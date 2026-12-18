/**
 * 打包验收：把构建产物拷到仓库外的临时目录，检查链接、启动后台、探活。
 *
 * 两种形态：
 *  1) 平台接入后（存在 rdfz-runtime/server.cjs）：按平台运行时需要的环境变量启动，
 *     带 application token 走 /lesson-app/<id>/api/health，并检查首页与一个子页面；
 *  2) 没有平台接入时：老逻辑，/healthz + 首页。
 *
 * 本项目不是 monorepo，没有 workspace 链接与原生模块，产物里也没有符号链接，
 * 所以这个脚本主要把"证明包完整"变成一条命令。
 *
 * 用法：pnpm verify:package
 */
import { cp, lstat, mkdir, mkdtemp, readdir, readlink, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

const root = process.cwd()
const webSrc = path.join(root, 'dist/web')
const serverSrc = path.join(root, 'dist/server')
const platform = existsSync(path.join(root, 'rdfz-runtime/server.cjs'))

const tmp = await mkdtemp(path.join(tmpdir(), 'gewu-package-'))
const publicDir = path.join(tmp, 'public')
const serverDir = path.join(tmp, 'server')

let failed = false
const fail = (msg) => {
  failed = true
  console.error('  [失败] ' + msg)
}

console.log('临时目录 ' + tmp)
console.log('模式：' + (platform ? '平台接入（rdfz-runtime）' : '独立 Node 后台'))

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

  const port = 8907
  const token = 'verify-token'
  const env = platform
    ? {
        ...process.env,
        PORT: String(port),
        RDFZ_LESSON_ID: 'verify',
        RDFZ_APPLICATION_TOKEN: token,
        RDFZ_OPUS_ROOT: path.join(tmp, 'opus'),
        RDFZ_SCHOOL_DATA_ROOT: path.join(tmp, 'data'),
        RDFZ_APPLICATION_HEALTH_PATH: '/api/health',
      }
    : {
        ...process.env,
        PORT: String(port),
        HOST: '127.0.0.1',
        WEB_DIR: publicDir,
        SERVE_STATIC: '1',
      }

  if (platform) {
    await mkdir(path.join(tmp, 'opus'), { recursive: true })
    await mkdir(path.join(tmp, 'data'), { recursive: true })
  }

  const child = spawn(process.execPath, [path.join(serverDir, 'index.mjs')], {
    // 平台 runtime 的静态根是 cwd 下的 public/，所以要在临时目录里启动
    cwd: platform ? tmp : root,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  })

  const base = platform ? `http://127.0.0.1:${port}/lesson-app/verify` : `http://127.0.0.1:${port}`
  const headers = platform ? { headers: { 'x-rdfz-application-token': token } } : {}
  const healthUrl = platform ? `${base}/api/health` : `${base}/healthz`

  let ok = false
  for (let i = 0; i < 30; i += 1) {
    try {
      const res = await fetch(healthUrl, headers)
      if (res.status === 200) {
        console.log(`  ${new URL(healthUrl).pathname} → ${res.status} ${(await res.text()).slice(0, 80)}`)
        ok = true
        break
      }
    } catch {
      /* 还没起来 */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  if (!ok) fail('15 秒内后台没有响应健康检查')

  if (ok) {
    const home = await fetch(`${base}/`, headers)
    console.log(`  首页 → ${home.status}`)
    if (home.status !== 200) fail('首页不是 200')

    // 平台 runtime 不做目录索引，顺手确认子页面用的是显式 index.html
    const sub = await fetch(`${base}/chapters/index.html?b=electric`, headers)
    console.log(`  子页面 /chapters/index.html?b=electric → ${sub.status}`)
    if (sub.status !== 200) fail('子页面不是 200')
  }

  child.kill('SIGTERM')
  await new Promise((r) => setTimeout(r, 300))
} catch (err) {
  fail(err instanceof Error ? err.message : String(err))
}

if (failed) {
  console.error('打包验收未通过')
  process.exitCode = 1
} else {
  console.log('打包验收通过：产物可脱离源码目录启动，健康检查 200')
}

if (!process.env.KEEP_TMP) {
  await rm(tmp, { recursive: true, force: true })
} else {
  console.log('已保留临时目录：' + tmp)
}
