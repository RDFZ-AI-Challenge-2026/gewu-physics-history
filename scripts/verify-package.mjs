/**
 * 打包验收：把构建产物拷到仓库外的临时目录，检查链接、启动后台、探活。
 *
 * 对应老师要求里的通用一条：
 *   "把前端和后台复制到仓库外同一临时目录……检查所有链接……用 node 启动后台，
 *    确认匿名健康检查返回 200。"
 *
 * 本项目不是 monorepo，没有 workspace 链接、没有原生模块，产物里也没有符号链接，
 * 所以这个脚本主要是把"证明包是完整的"变成一条命令，而不是靠口头说明。
 *
 * 用法：pnpm verify:package
 */
import { cp, lstat, mkdtemp, readdir, readlink, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

const root = process.cwd()
const webSrc = path.join(root, 'dist/web')
const serverSrc = path.join(root, 'dist/server')

const tmp = await mkdtemp(path.join(tmpdir(), 'gewu-package-'))
const publicDir = path.join(tmp, 'public')
const serverDir = path.join(tmp, 'server')

let failed = false
const fail = (msg) => {
  failed = true
  console.error('  [失败] ' + msg)
}

console.log('临时目录 ' + tmp)

try {
  await cp(webSrc, publicDir, { recursive: true, verbatimSymlinks: true })
  await cp(serverSrc, serverDir, { recursive: true, verbatimSymlinks: true })
  console.log('  已复制 dist/web → public/，dist/server → server/')

  // 逐个检查符号链接：必须存在，且解析后仍在临时目录内部
  let linkCount = 0
  async function walk(dir) {
    for (const entry of await readdir(dir)) {
      const p = path.join(dir, entry)
      const st = await lstat(p)
      if (st.isSymbolicLink()) {
        linkCount += 1
        const target = path.resolve(path.dirname(p), await readlink(p))
        if (!target.startsWith(tmp + path.sep)) {
          fail(`链接指到产物外：${path.relative(tmp, p)} → ${target}`)
        }
        if (!(await lstat(target).catch(() => null))) {
          fail(`链接已断：${path.relative(tmp, p)} → ${target}`)
        }
      } else if (st.isDirectory()) {
        await walk(p)
      }
    }
  }
  await walk(publicDir)
  await walk(serverDir)
  console.log(`  符号链接 ${linkCount} 个，均在产物内部${linkCount ? '' : '（本来就没有）'}`)

  // 在临时目录里启动后台，前端也由它托管
  const port = 8907
  const child = spawn(process.execPath, [path.join(serverDir, 'index.mjs')], {
    env: {
      ...process.env,
      PORT: String(port),
      HOST: '127.0.0.1',
      WEB_DIR: publicDir,
      SERVE_STATIC: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  const healthUrl = `http://127.0.0.1:${port}/healthz`
  let ok = false
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(healthUrl)
      if (res.status === 200) {
        console.log(`  /healthz → ${res.status} ${(await res.text()).slice(0, 80)}`)
        ok = true
        break
      }
    } catch {
      /* 还没起来 */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  if (!ok) fail('15 秒内后台没有响应 /healthz')

  const home = await fetch(`http://127.0.0.1:${port}/`)
  console.log(`  首页 → ${home.status}`)
  if (home.status !== 200) fail('首页不是 200')

  child.kill('SIGTERM')
  await new Promise((r) => setTimeout(r, 300))
} catch (err) {
  fail(err instanceof Error ? err.message : String(err))
}

if (failed) {
  console.error('打包验收未通过')
  process.exitCode = 1
} else {
  console.log('打包验收通过：产物可脱离源码目录启动，匿名健康检查 200')
}

if (!process.env.KEEP_TMP) {
  await rm(tmp, { recursive: true, force: true })
} else {
  console.log('已保留临时目录：' + tmp)
}
