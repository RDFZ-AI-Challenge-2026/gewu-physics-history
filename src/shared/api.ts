import { config } from './config'

/**
 * 模型对话客户端
 *
 * 浏览器不再持有任何凭据：Key 只存在于 Node 后台的环境变量里，
 * 这里只把「时代 + 用户原话」发过去，拿回一句话。
 *
 * 后端不可用时不抛错、不装死，返回调用方给的离线文案——
 * 这是老师要求保留的「离线反馈」，也是学生断网时还能继续走关的底线。
 */
export interface AskOptions {
  era: string
  text: string
  context?: string
  /** 库仑关用：explain（回应解释）或 test（回应检验方案） */
  mode?: string
  fallback?: string
  signal?: AbortSignal
}

export interface AskResult {
  text: string
  offline: boolean
  error?: string
}

export async function ask(opts: AskOptions): Promise<AskResult> {
  const fallback = opts.fallback || ''
  try {
    const res = await fetch(`${config.apiBase}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ era: opts.era, text: opts.text, context: opts.context || '', mode: opts.mode || '' }),
      signal: opts.signal,
    })
    if (!res.ok) {
      return { text: fallback, offline: true, error: `HTTP ${res.status}` }
    }
    const data = (await res.json()) as { text?: string }
    if (!data.text) {
      return { text: fallback, offline: true, error: '返回为空' }
    }
    return { text: data.text, offline: false }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return { text: fallback, offline: true, error: msg }
  }
}

/** 健康检查，用于开发时确认后台通了 */
export async function health(): Promise<{ ok: boolean; detail: string }> {
  try {
    const res = await fetch(`${config.apiBase.replace(/\/api$/, '')}/healthz`)
    if (!res.ok) return { ok: false, detail: `HTTP ${res.status}` }
    const data = (await res.json()) as { ok?: boolean; model?: string }
    return { ok: !!data.ok, detail: data.model ? `模型 ${data.model}` : '后台在线' }
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : '连接失败' }
  }
}
