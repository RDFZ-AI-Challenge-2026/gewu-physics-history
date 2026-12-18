import { useState } from 'react'
import { ask } from '@/shared/api'

interface FollowUpProps {
  /** 学生刚写下的原话 */
  text: string
  /** 这一屏的背景，给模型用 */
  context?: string
  /** 没接模型时的专属追问（不是占位文案，每屏不同） */
  fallback: string
  /** 没写内容时不给发 */
  disabled?: boolean
}

/**
 * AI 只接"你怎么想"：不判对错、不讲课、不给结论。
 * 没接模型时落到本屏预置的追问，流程照常能走完。
 */
export default function FollowUp({ text, context, fallback, disabled }: FollowUpProps) {
  const [reply, setReply] = useState('')
  const [offline, setOffline] = useState(false)
  const [loading, setLoading] = useState(false)

  const send = async () => {
    setLoading(true)
    const r = await ask({ era: 'm3', text, context, fallback })
    setReply(r.text)
    setOffline(r.offline)
    setLoading(false)
  }

  return (
    <div className="followup">
      <button className="mini" disabled={disabled || loading} onClick={send}>
        {loading ? '他在想……' : reply ? '再追问一次' : '让他接一句'}
      </button>
      {reply && (
        <div className="reply show">
          {reply}
          <div className="reply-tag">{offline ? '离线引导 · 只追问，不判对错' : '只追问，不判对错'}</div>
        </div>
      )}
    </div>
  )
}
