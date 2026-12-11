import { useEffect, useRef, useState } from 'react'
import { STAGES, fallbackComp } from './data'
import { SCENES } from './scenes'
import { ask } from '@/shared/api'

/* ── 共用的场景画布：挂载即循环，卸载即停 ─────────────── */
function SceneCanvas({ i }: { i: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const c = cv?.getContext('2d')
    if (!cv || !c) return
    let raf = 0
    const loop = () => {
      const t = performance.now() / 1000
      cv.height = cv.height
      SCENES[i](t % (Math.PI * 8), c)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [i])
  return <canvas ref={ref} width={720} height={280} />
}

/* ── 第 1 步 · 看时代 ─────────────────────────────── */
export function EraView({ i, onNext }: { i: number; onNext: () => void }) {
  const s = STAGES[i]
  return (
    <div className="inner">
      <div className="stepline">第 {i + 1} 站 · 第 1 步 / 4 · 看时代</div>
      <div className="era"><span className="y">{s.y}</span><span className="p">{s.p}</span></div>
      <SceneCanvas i={i} />
      <div style={{ marginTop: 16 }} dangerouslySetInnerHTML={{ __html: s.eraIntro }} />
      <div className="center"><button className="btn" onClick={onNext}>轮到你了 →</button></div>
    </div>
  )
}

/* ── 第 2 步 · 你的解释（AI/离线） ─────────────────── */
export function ExplainView({
  i, value, onChange, onNext,
}: {
  i: number
  value: string
  onChange: (v: string) => void
  onNext: () => void
}) {
  const s = STAGES[i]
  const [reply, setReply] = useState<{ html: string; ai: boolean } | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    const v = value.trim()
    if (!v) {
      setReply({ html: '写一句就好——哪怕它看起来幼稚。泰勒斯的那句，也并不高明。', ai: false })
      return
    }
    setBusy(true)
    setReply({ html: `<span class="muted">（${s.p}，同行正在提笔回复……）</span>`, ai: false })
    const res = await ask({
      era: `c${i}`, mode: 'explain',
      text: `现象：${s.recall}\n我的解释：${v}`,
    })
    setBusy(false)
    if (res.offline || !res.text) {
      setReply({
        html: `<b>同行：</b>${fallbackComp(i, v)}<div class="muted aiopt">—— 离线引导（${res.error || '后台未配置模型'}）</div>`,
        ai: false,
      })
    } else {
      setReply({ html: `<b>同行：</b>${res.text}<div class="muted aiopt">—— AI 扮演 · ${s.p}</div>`, ai: true })
    }
  }

  return (
    <div className="inner">
      <div className="stepline">第 {i + 1} 站 · 第 2 步 / 4 · 你的解释</div>
      <h2>{s.decQ}</h2>
      <p className="muted">回到刚才的现象：{s.recall}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="用你自己的话写下解释——它是错的也没关系，历史上的解释错得更离谱……"
      />
      <div className="center">
        <button className="btn" disabled={busy} onClick={submit}>说出我的解释</button>
        {reply && !busy && (
          <button className="btn ghost" style={{ marginLeft: 10 }} onClick={onNext}>记下这场讨论 → 检验它</button>
        )}
      </div>
      {reply && <div className="reply" dangerouslySetInnerHTML={{ __html: reply.html }} />}
    </div>
  )
}

/* ── 第 3 步 · 你的检验（AI/离线） ─────────────────── */
export function TestView({
  i, expl, onRecord, onNext,
}: {
  i: number
  expl: string
  onRecord: (method: string) => void
  onNext: () => void
}) {
  const s = STAGES[i]
  const [sel, setSel] = useState<string>('')
  const [own, setOwn] = useState('')
  const [reply, setReply] = useState<{ html: string; ai: boolean } | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    let methodText = own.trim() ? `「${own.trim().length > 24 ? own.trim().slice(0, 24) + '…' : own.trim()}」` : ''
    if (!methodText && sel) methodText = s.methods.find((m) => m[0] === sel)?.[1] || ''
    if (!methodText) {
      setReply({ html: '先选一种办法，或写下你自己的。空白记录可进不了报告。', ai: false })
      return
    }
    onRecord(methodText)
    setBusy(true)
    setReply({ html: '<span class="muted">（同行们在评估你的方案……）</span>', ai: false })
    const view = expl || '（未留原话）'
    const res = await ask({
      era: `c${i}`, mode: 'test',
      text: `现象背景：${s.recall}`,
      context: `用户为了检验自己的解释「${view}」，设计了这样的检验：${methodText}`,
    })
    setBusy(false)
    if (res.offline || !res.text) {
      const fb = sel && s.testRes[sel]
        ? s.testRes[sel]
        : '没人试过这个路子——它可能打开新门，也可能一无所获，只有做了才知道。'
      setReply({
        html: `<b>同行：</b>${fb}<div class="muted aiopt">—— 离线引导（${res.error || '后台未配置模型'}）</div>`,
        ai: false,
      })
    } else {
      setReply({ html: `<b>同行：</b>${res.text}<div class="muted aiopt">—— AI 扮演 · ${s.p}</div>`, ai: true })
    }
  }

  return (
    <div className="inner">
      <div className="stepline">第 {i + 1} 站 · 第 3 步 / 4 · 你的检验</div>
      <h2>{s.testQ}</h2>
      <p className="muted">方法没有高低，选你真的会去做的。也可以自己写。</p>
      <div className="methods">
        {s.methods.map(([key, text], mi) => (
          <div
            key={key}
            className={`method${sel === key ? ' sel' : ''}`}
            onClick={() => setSel(sel === key ? '' : key)}
          >
            {String.fromCharCode(65 + mi)}. {text}
          </div>
        ))}
      </div>
      <textarea
        value={own}
        onChange={(e) => setOwn(e.target.value)}
        placeholder="或者写下你自己的检验办法……"
      />
      <div className="center">
        <button className="btn" disabled={busy} onClick={submit}>就这么办</button>
        {reply && !busy && (
          <button className="btn ghost" style={{ marginLeft: 10 }} onClick={onNext}>检验完了 → 翻开历史</button>
        )}
      </div>
      {reply && <div className="reply" dangerouslySetInnerHTML={{ __html: reply.html }} />}
    </div>
  )
}

/* ── 第 4 步 · 历史对答案 ─────────────────────────── */
export function HistoryView({
  i, onNext, isLast,
}: {
  i: number
  onNext: () => void
  isLast: boolean
}) {
  const s = STAGES[i]
  return (
    <div className="inner">
      <div className="stepline">第 {i + 1} 站 · 第 4 步 / 4 · 历史对答案</div>
      <h2>历史上实际发生了什么</h2>
      <SceneCanvas i={i} />
      <div style={{ marginTop: 16 }} dangerouslySetInnerHTML={{ __html: s.history }} />
      <table className="cmp">
        <tbody>
          {s.cmp.map((row, ri) => (
            <tr key={ri}>
              {ri === 0 ? (
                <>
                  <th>{row[0]}</th>
                  <th>{row[1]}</th>
                </>
              ) : (
                <>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="center">
        <button className="btn" onClick={onNext}>
          {isLast ? '185 年走完了 → 去亲手测量' : '时间前进 → 下一站'}
        </button>
      </div>
    </div>
  )
}
