/**
 * 格物 GeWu · 后台
 *
 * 只做三件事，所以刻意不引框架、不引依赖：
 *   1. GET  /healthz    健康检查，匿名可访问，永远 200
 *   2. POST /api/chat   把「时代 + 用户原话」转给模型，Key 只在这个进程里
 *   3. 静态文件          有 dist/web 时顺手把前端也托管了，方便课堂本地跑
 *
 * 打包成单文件后可以脱离源码树直接：node dist/server/index.mjs
 */
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { createReadStream, readFileSync } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { systemPrompt, coulombPrompt } from './prompts'

/* ── 先读 .env，再读配置 ───────────────────────────────────
 * 不用 dotenv，二十行就够，保持零依赖。
 * 已经存在的环境变量优先（便于容器里直接覆盖），.env 只做兜底。
 */
function loadEnvFile(file = process.env.ENV_FILE || '.env') {
  let text = ''
  try {
    text = readFileSync(file, 'utf8')
  } catch {
    return // 没有 .env 是正常情况，继续用系统环境变量
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq <= 0) continue
    const key = line.slice(0, eq).trim()
    let value = line.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) process.env[key] = value
  }
}

loadEnvFile()

/* ── 配置：全部来自环境变量，代码里不出现任何密钥 ───────────── */
const PORT = Number(process.env.PORT || 8787)
const rawHost = process.env.HOST || process.env.HOSTNAME || ''
// HOSTNAME 在容器里常常是容器名，绑不上会 EADDRNOTAVAIL，所以只认 IP / localhost
const HOST = /^[0-9.]+$|^localhost$|^\[?[0-9a-f:]+\]?$/i.test(rawHost) ? rawHost : '0.0.0.0'

const MODEL_BASE = (process.env.MODEL_BASE_URL || '').replace(/\/+$/, '')
const MODEL_KEY = process.env.MODEL_API_KEY || ''
const MODEL_NAME = process.env.MODEL_NAME || 'Qwen/Qwen2.5-7B-Instruct'
const TIMEOUT_MS = Number(process.env.MODEL_TIMEOUT_MS || 20000)
const MAX_INPUT = 2000

const HERE = path.dirname(fileURLToPath(import.meta.url))
const WEB_DIR = process.env.WEB_DIR || path.join(HERE, '..', 'web')
const SERVE_STATIC = process.env.SERVE_STATIC !== '0'

/* ── 小工具 ──────────────────────────────────────────────── */
function json(res: ServerResponse, status: number, body: unknown) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
  })
  res.end(payload)
}

function cors(res: ServerResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Access-Control-Max-Age', '86400')
}

function readBody(req: IncomingMessage, limit = 64 * 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (c: Buffer) => {
      size += c.length
      if (size > limit) {
        reject(new Error('请求体过大'))
        req.destroy()
        return
      }
      chunks.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

/* ── 静态文件（可选） ─────────────────────────────────────── */
async function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string) {
  let rel = decodeURIComponent(pathname).replace(/^\/+/, '')
  if (rel.includes('..')) {
    json(res, 400, { error: '非法路径' })
    return
  }
  if (rel === '' || rel.endsWith('/')) rel += 'index.html'

  const file = path.join(WEB_DIR, rel)
  try {
    const info = await stat(file)
    if (info.isDirectory()) return serveStatic(req, res, pathname.replace(/\/?$/, '/') + 'index.html')
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': info.size,
      'Cache-Control': rel.endsWith('.html') ? 'no-cache' : 'public, max-age=3600',
    })
    createReadStream(file).pipe(res)
  } catch {
    json(res, 404, { error: '页面不存在', path: pathname })
  }
}

/* ── 模型转发 ────────────────────────────────────────────── */
async function chat(req: IncomingMessage, res: ServerResponse) {
  if (!MODEL_BASE || !MODEL_KEY) {
    json(res, 503, {
      error: '模型未配置',
      hint: '部署时设置 MODEL_BASE_URL、MODEL_API_KEY、MODEL_NAME 三个环境变量',
    })
    return
  }

  let body: { era?: string; text?: string; context?: string; mode?: string }
  try {
    body = JSON.parse(await readBody(req))
  } catch {
    json(res, 400, { error: '请求体不是合法 JSON' })
    return
  }

  const text = String(body.text || '').trim()
  if (!text) {
    json(res, 400, { error: '缺少 text' })
    return
  }
  if (text.length > MAX_INPUT) {
    json(res, 413, { error: `输入超过 ${MAX_INPUT} 字` })
    return
  }

  // 库仑关的时代角色是每站一套（c0..c4），并分「解释回应 / 检验回应」两种模式
  const sys =
    coulombPrompt(String(body.era || ''), String(body.mode || ''), String(body.context || '')) ||
    systemPrompt(String(body.era || 'm1'), body.context)

  try {
    const upstream = await fetch(`${MODEL_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${MODEL_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        temperature: 0.9,
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: text },
        ],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    if (!upstream.ok) {
      // 只回状态码，绝不把上游响应体里的 key 片段或请求头带出去
      json(res, 502, { error: `模型返回 HTTP ${upstream.status}` })
      return
    }

    const data = (await upstream.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }
    const content = data.choices?.[0]?.message?.content?.trim()
    if (!content) {
      json(res, 502, { error: '模型返回为空' })
      return
    }
    json(res, 200, { text: content, model: MODEL_NAME })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    json(res, 504, { error: `调用模型失败：${msg}` })
  }
}

/* ── 路由 ────────────────────────────────────────────────── */
const server = createServer(async (req, res) => {
  cors(res)
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  // 用后缀匹配，是为了让 /gewu/healthz、/gewu/api/chat 这种挂在前缀下的部署也能直接用
  if (pathname.endsWith('/healthz')) {
    json(res, 200, {
      ok: true,
      model: MODEL_NAME,
      upstream: Boolean(MODEL_BASE && MODEL_KEY),
      uptime: Math.round(process.uptime()),
    })
    return
  }

  if (pathname.endsWith('/api/chat') && req.method === 'POST') {
    await chat(req, res)
    return
  }

  if (SERVE_STATIC && req.method === 'GET') {
    await serveStatic(req, res, pathname)
    return
  }

  json(res, 404, { error: '没有这个接口' })
})

server.listen(PORT, HOST, () => {
  const upstream = MODEL_BASE && MODEL_KEY ? `已配置 · ${MODEL_NAME}` : '未配置（/api/chat 会返回 503）'
  console.log(`[gewu] 后台已启动 http://${HOST}:${PORT}`)
  console.log(`[gewu] 健康检查 /healthz`)
  console.log(`[gewu] 模型 ${upstream}`)
  if (SERVE_STATIC) console.log(`[gewu] 静态目录 ${WEB_DIR}`)
})

for (const sig of ['SIGINT', 'SIGTERM'] as const) {
  process.on(sig, () => {
    console.log(`\n[gewu] 收到 ${sig}，正在关闭`)
    server.close(() => process.exit(0))
  })
}
