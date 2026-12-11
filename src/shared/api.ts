import { apiBase, confirmIdentity, isCurrent, requestLogin } from '../../legacy/shared/identity.js'

export interface AskOptions {
  era: string
  text: string
  context?: string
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
    const identity = await confirmIdentity()
    if (!identity.student) {
      requestLogin()
      return { text: fallback, offline: true, error: '请先登录，再重新发起模型追问' }
    }
    const signal = opts.signal ? AbortSignal.any([opts.signal, identity.signal]) : identity.signal
    const res = await fetch(`${apiBase}/chat`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ era: opts.era, text: opts.text, context: opts.context || '', mode: opts.mode || '' }),
      signal,
    })
    if (!isCurrent(identity.generation)) throw new Error('身份已变化，请重新操作')
    if (res.status === 401) {
      requestLogin()
      return { text: fallback, offline: true, error: '请确认学生身份后重试' }
    }
    if (!res.ok) return { text: fallback, offline: true, error: `HTTP ${res.status}` }
    const data: { text?: string } = await res.json()
    if (!isCurrent(identity.generation)) throw new Error('身份已变化，请重新操作')
    if (!data.text) return { text: fallback, offline: true, error: '返回为空' }
    return { text: data.text, offline: false }
  } catch (err) {
    return { text: fallback, offline: true, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function health(): Promise<{ ok: boolean; detail: string }> {
  try {
    const res = await fetch(`${apiBase}/health`)
    if (!res.ok) return { ok: false, detail: `HTTP ${res.status}` }
    const data: { ok?: boolean } = await res.json()
    return { ok: !!data.ok, detail: '平台模型服务' }
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : '连接失败' }
  }
}
