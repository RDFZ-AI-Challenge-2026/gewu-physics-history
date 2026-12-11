import { systemPrompt, coulombPrompt } from './prompts'
import runtime from '../../rdfz-runtime/server.cjs'

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
})

runtime.startLessonApplication(async ({ request, context, pathSegments, runtimeServices }) => {
  const route = pathSegments.join('/')
  if (request.method === 'GET' && route === 'api/health') return json(200, { ok: true })
  if (request.method === 'GET' && route === 'api/session') return json(200, { student: context.student ?? null })
  if (route !== 'api/chat') return json(404, { error: '没有这个接口' })
  if (request.method !== 'POST') return json(405, { error: '请求方法不支持' })
  if (!context.student || !context.dataScope) return json(401, { error: '请先确认学生身份，再重新发起模型追问' })
  let body: unknown
  try {
    const raw = await request.text()
    if (raw.length > 65536) return json(413, { error: '请求体过大' })
    body = JSON.parse(raw)
  } catch {
    return json(400, { error: '请求体不是合法 JSON' })
  }
  if (!body || typeof body !== 'object') return json(400, { error: '请求体格式错误' })
  const text = 'text' in body && typeof body.text === 'string' ? body.text.trim() : ''
  const era = 'era' in body && typeof body.era === 'string' ? body.era : 'm1'
  const mode = 'mode' in body && typeof body.mode === 'string' ? body.mode : ''
  const extra = 'context' in body && typeof body.context === 'string' ? body.context : ''
  if (!text) return json(400, { error: '缺少 text' })
  if (text.length > 2000) return json(413, { error: '输入超过 2000 字' })
  const sys = coulombPrompt(era, mode, extra) || systemPrompt(era, extra)
  try {
    const result = await runtimeServices.chatCompletion({
      messages: [{ role: 'system', content: sys }, { role: 'user', content: text }],
      timeoutMs: 20000,
      signal: request.signal,
    })
    const content = result.content.trim()
    if (!content) return json(502, { error: '模型返回为空' })
    return json(200, { text: content })
  } catch {
    return json(504, { error: '平台模型暂时不可用，请稍后重试；可以继续使用离线引导' })
  }
})
