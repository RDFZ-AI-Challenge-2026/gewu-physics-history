import { useEffect, useRef, useState } from 'react'
import { drawTor, drawGraph, drawQ, torForce, type TorState, type Rec } from './scenes'

/* ── 第 24 屏 · 扭秤 ─────────────────────────────── */
export function TorsionView({
  records, onRecords,
}: {
  records: Rec[]
  onRecords: (r: Rec[]) => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const tor = useRef<TorState>({ q1: 0, q2: 5, r: 50, angle: 0 })
  const [r, setR] = useState(50)
  const [q2, setQ2] = useState(5)
  const [f, setF] = useState('0')
  const [chargeText, setChargeText] = useState('🧶 用毛皮摩擦金属针')
  const [hintN, setHintN] = useState(0)

  const HINTS = [
    '每件器材都能摆弄：先用<b>毛皮摩擦金属针</b>——不摩擦的话，指针永远不会动。然后拖动"距离"滑杆，看 F 怎么变。',
    '看到变化后，按<b>"记录一组数据"</b>把当前的 r 和 F 存进表格。改变距离，多记几组（至少 4 组，距离差别大一点）。',
    '下一页注意两张图：<b>F 对 r</b> 是曲线，<b>F 对 1/r²</b> 是直线。直线就是库仑定律的核心。',
  ]

  useEffect(() => {
    const cv = ref.current
    const c = cv?.getContext('2d')
    if (!cv || !c) return
    const id = window.setInterval(() => {
      tor.current.r = r
      tor.current.q2 = q2
      drawTor(c, tor.current)
    }, 40)
    return () => window.clearInterval(id)
  }, [r, q2])

  useEffect(() => {
    setF(torForce({ ...tor.current, r, q2 }).toFixed(1))
  }, [r, q2])

  const charge = () => {
    tor.current.q1 = 5
    setF(torForce({ ...tor.current, r, q2 }).toFixed(1))
    setChargeText('✓ 金属针已带电')
    window.setTimeout(() => setChargeText('🧶 用毛皮摩擦金属针'), 1500)
  }

  const record = () => {
    if (tor.current.q1 === 0) {
      setHintN(-1) // 触发"未充电"提示
      return
    }
    const F = +(torForce({ ...tor.current, r, q2 }) * (1 + (Math.random() - 0.5) * 0.04)).toFixed(1)
    onRecords([...records, { r, q: q2, F }])
  }

  const clearRec = () => onRecords([])

  return (
    <div className="inner">
      <div className="tag">亲手测量 · 1785</div>
      <h2>库仑的扭秤</h2>
      <p>器材全部给到你：<b>细悬丝、带刻度圆盘、可充电的金属针与双球、一个带电球 C、记录按钮</b>。怎么用，由你决定。</p>
      <canvas ref={ref} width={720} height={340} />
      <div className="ctrl">
        <label>C 球距离 <input type="range" min={14} max={70} step={1} value={r} onChange={(e) => setR(+e.target.value)} /> <span className="readout">r = <b style={{ fontSize: 14 }}>{r}</b> 格</span></label>
        <label>C 球电量 <input type="range" min={0} max={10} step={1} value={q2} onChange={(e) => setQ2(+e.target.value)} /> <span className="readout">q = <b style={{ fontSize: 14 }}>{q2}</b></span></label>
      </div>
      <div className="ctrl">
        <button className="btn ghost mini" onClick={charge}>{chargeText}</button>
        <button className="btn ghost mini" onClick={record}>📋 记录一组数据</button>
        <button className="btn ghost mini" onClick={clearRec}>清空数据</button>
        <span className="readout" style={{ marginLeft: 'auto' }}>测得的斥力 F = <b>{f}</b> 格</span>
      </div>
      {records.length > 0 && (
        <table>
          <thead>
            <tr><th>#</th><th>距离 r（格）</th><th>C 球电量 q</th><th>斥力 F（格）</th></tr>
          </thead>
          <tbody>
            {records.map((rc, i) => (
              <tr key={i}><td>{i + 1}</td><td>{rc.r}</td><td>{rc.q}</td><td>{rc.F}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      {(hintN > 0 || hintN === -1) && (
        <div className="hintbox" dangerouslySetInnerHTML={{
          __html: hintN === -1
            ? '<b>提示：</b>指针纹丝不动——器材好像还没"激活"。想想现象里，棒是怎么带上电的？'
            : hintN <= HINTS.length
              ? `<b>提示 ${hintN}/3：</b>${HINTS[hintN - 1]}`
              : '<b>提示用完了。</b>带着你现有的数据去下一页，让图替你说话。',
        }} />
      )}
      <div className="center">
        <button
          className="btn mini ghost"
          disabled={hintN > HINTS.length}
          onClick={() => setHintN((n) => (n < 0 ? 1 : n + 1))}
        >
          我需要提示（共 3 条，用完即止）
        </button>
      </div>
    </div>
  )
}

/* ── 第 25 屏 · 归纳一 ────────────────────────────── */
export function GraphView({
  records, value, onChange,
}: {
  records: Rec[]
  value: string
  onChange: (v: string) => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [reply, setReply] = useState('')
  const [hint, setHint] = useState(false)

  useEffect(() => {
    const c = ref.current?.getContext('2d')
    if (c) drawGraph(c, records)
  }, [records])

  const submit = () => {
    const v = value.trim()
    if (!v) {
      setReply('先写一句你的判断，写错了也没关系——库仑之前所有人的猜想也未必全对。')
      return
    }
    const echo = `你写「${v.length > 24 ? v.slice(0, 24) + '…' : v}」。<br><br>`
    const hit = /平方|²|2次方|二次方|反比/.test(v)
    setReply(echo + (hit
      ? '<b>结论正确。</b>F 与 r² 成反比——橙色图上那些点连成一条过原点的直线，就是"平方反比"在数据里的长相。1785 年库仑正是靠这个形状下的结论。'
      : '注意两张图的差别：<b>F 对 r</b> 是弯下去的曲线；<b>F 对 1/r²</b> 是直线。"直线"在物理里几乎总是意味着某种正比。修正一下你的结论？'))
  }

  return (
    <div className="inner">
      <div className="tag">归纳 · 一</div>
      <h2>数据会说话</h2>
      <p>蓝点是 F 随 r 的变化；橙点是同一个 F 画在 1/r² 的横轴上。</p>
      <canvas ref={ref} width={720} height={320} />
      <p style={{ marginTop: 16 }}><b>用你自己的话回答：F 和 r 之间是什么关系？</b></p>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder="例如：当 r 变成原来的 2 倍时，F ……" />
      <div className="center"><button className="btn" onClick={submit}>提交结论</button></div>
      {reply && <div className="reply" dangerouslySetInnerHTML={{ __html: reply }} />}
      {hint && (
        <div className="hintbox"><b>提示：</b>比较相隔最远的两组数据——当 r 变成原来的 2 倍时，F 变成了几分之一？再试 3 倍。找一个不变的"倍数关系"。</div>
      )}
      <div className="center">
        <button className="btn mini ghost" onClick={() => setHint(true)}>想不出来？接受一条提示</button>
      </div>
    </div>
  )
}

/* ── 第 26 屏 · 归纳二 ────────────────────────────── */
export function QView({
  value, onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [q1, setQ1] = useState(5)
  const [q2, setQ2] = useState(5)
  const [reply, setReply] = useState('')

  useEffect(() => {
    const c = ref.current?.getContext('2d')
    if (c) drawQ(c, q1, q2)
  }, [q1, q2])

  const submit = () => {
    const v = value.trim()
    if (!v) {
      setReply('摆弄一下两个滑杆，看 F 的数字怎么变，再写。')
      return
    }
    const echo = `你写「${v.length > 24 ? v.slice(0, 24) + '…' : v}」。<br><br>`
    const hit = /正比|乘|积/.test(v)
    setReply(echo + (hit ? '<b>结论正确。</b>' : '') +
      'F 与 q₁、q₂ 的<b>乘积</b>成正比——q₁ 翻倍，F 翻倍；两个都翻倍，F 变四倍。' +
      (hit ? '你已经把库仑定律的两个部分都自己找齐了，下一页见全貌。' : '去下一页，把两条规律合在一起。'))
  }

  return (
    <div className="inner">
      <div className="tag">归纳 · 二</div>
      <h2>电量呢？</h2>
      <p>距离固定 r = 40 格，两边电量都可调。摆弄它，然后回答：F 和 q₁、q₂ 是什么关系？</p>
      <canvas ref={ref} width={720} height={240} />
      <div className="ctrl">
        <label>针上电量 q₁ <input type="range" min={1} max={10} value={q1} onChange={(e) => setQ1(+e.target.value)} /> <b style={{ fontSize: 14 }}>{q1}</b></label>
        <label>C 球电量 q₂ <input type="range" min={1} max={10} value={q2} onChange={(e) => setQ2(+e.target.value)} /> <b style={{ fontSize: 14 }}>{q2}</b></label>
        <span className="readout">F = <b>{(q1 * q2).toFixed(0)}</b> 格</span>
      </div>
      <p style={{ marginTop: 16 }}><b>你的结论：</b></p>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder="F 和 q₁、q₂ 的关系是……" />
      <div className="center"><button className="btn" onClick={submit}>提交结论</button></div>
      {reply && <div className="reply" dangerouslySetInnerHTML={{ __html: reply }} />}
    </div>
  )
}
