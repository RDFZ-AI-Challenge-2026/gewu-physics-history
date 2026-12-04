import { useEffect, useRef, useState } from 'react'
import { clamp, roundRect } from './util'

interface Bit {
  x: number; y: number; vx: number; vy: number; stuck: boolean; ph: number; rot: number
}

const makeBits = (): Bit[] =>
  Array.from({ length: 8 }, (_, i) => ({
    x: 430 + (i % 4) * 58,
    y: 225 + Math.floor(i / 4) * 48,
    vx: 0, vy: 0, stuck: false, ph: Math.random() * 6, rot: Math.random() * 0.5,
  }))

const HINTS = [
  '台上的每样东西都能"摆弄"：梳子可以拿起来拖动，毛衣区域似乎有点特别——把梳子<b>按在毛衣上摩擦几下</b>试试，然后去纸屑那儿转一圈。',
  '试过<b>打湿梳子</b>吗？它在什么时候会让结果完全不同？对照"打湿前后"的差别，往往就是规律的所在。',
]

/**
 * 第 3 屏 · 实验台。
 * 电荷积累、拖拽摩擦、纸屑吸附的物理参数一字未改，照搬旧版。
 */
export default function Lab({
  note,
  onNote,
  onNext,
}: {
  note: string
  onNote: (v: string) => void
  onNext: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const charge = useRef(0)
  const dragging = useRef(false)
  const comb = useRef({ x: 140, y: 120 })
  const bits = useRef<Bit[]>(makeBits())
  const rafRef = useRef(0)

  const [hintN, setHintN] = useState(0)
  const [wetText, setWetText] = useState('打湿梳子')
  const [noteErr, setNoteErr] = useState(false)

  /* 物理与绘制循环 */
  useEffect(() => {
    const cv = canvasRef.current
    const lc = cv?.getContext('2d')
    if (!cv || !lc) return

    const draw = () => {
      const { x: px, y: py } = comb.current
      lc.clearRect(0, 0, 680, 320)
      lc.fillStyle = '#f6f6f7'
      lc.fillRect(0, 0, 680, 320)
      lc.fillStyle = '#eceef1'
      roundRect(lc, 52, 58, 200, 196, 18)
      lc.fill()
      lc.strokeStyle = '#dcdfe4'
      lc.lineWidth = 1
      for (let y = 84; y < 246; y += 20) {
        lc.beginPath(); lc.moveTo(64, y); lc.lineTo(240, y); lc.stroke()
      }
      lc.fillStyle = '#9a9ba1'
      lc.font = '12px sans-serif'
      lc.textAlign = 'center'
      lc.fillText('毛衣 · 可摩擦', 152, 276)
      lc.strokeStyle = '#e0e0e2'
      lc.beginPath(); lc.moveTo(300, 292); lc.lineTo(650, 292); lc.stroke()
      lc.fillText('纸屑', 560, 312)
      bits.current.forEach((b) => {
        b.rot += b.vx * 0.002
        lc.save()
        lc.translate(b.x, b.y)
        lc.rotate(b.rot + Math.sin(b.ph + Date.now() * 0.001) * 0.05 * (b.stuck ? 0 : 1))
        lc.fillStyle = b.stuck ? '#3056d3' : '#c6bfae'
        lc.fillRect(-8, -5, 16, 10)
        lc.restore()
      })
      lc.fillStyle = 'rgba(0,0,0,.06)'
      lc.beginPath(); lc.ellipse(px + 38, py + 40, 42, 7, 0, 0, 7); lc.fill()
      lc.fillStyle = '#2c2e33'
      roundRect(lc, px, py, 76, 19, 4)
      lc.fill()
      for (let i = 0; i < 8; i++) lc.fillRect(px + 5 + i * 9, py + 19, 3.5, 13)
      if (charge.current > 20) {
        for (let i = 0; i < 6; i++) {
          const a = Math.random() * 7
          lc.fillStyle = `rgba(48,86,211,${0.25 + Math.random() * 0.4})`
          lc.beginPath()
          lc.arc(px + 38 + Math.cos(a) * 44, py + 14 + Math.sin(a) * 28, 1.8, 0, 7)
          lc.fill()
        }
      }
    }

    let lastT = performance.now()
    const loop = (now: number) => {
      const dt = Math.min((now - lastT) / 16.7, 3)
      lastT = now
      if (charge.current > 0) charge.current = Math.max(0, charge.current - 0.03 * dt)
      const { x: px, y: py } = comb.current
      bits.current.forEach((b) => {
        if (b.stuck) {
          b.x += (px + 38 - b.x) * 0.25 * dt
          b.y += (py + 34 - b.y) * 0.25 * dt
          return
        }
        const dx = px + 38 - b.x
        const dy = py + 26 - b.y
        const d = Math.hypot(dx, dy) || 1
        if (charge.current > 18 && d < 150) {
          const f = ((150 - d) * 0.012 * charge.current) / 100
          b.vx += (dx / d) * f * dt * 4
          b.vy += (dy / d) * f * dt * 4
        }
        b.vy += 0.05 * dt
        b.vx *= Math.pow(0.94, dt)
        b.vy *= Math.pow(0.94, dt)
        b.x += b.vx * dt
        b.y += b.vy * dt
        if (b.y > 262) { b.y = 262; b.vy = 0; b.vx *= 0.7 }
        const d2 = Math.hypot(px + 38 - b.x, py + 26 - b.y)
        if (charge.current > 18 && d2 < 16) b.stuck = true
      })
      if (fillRef.current) fillRef.current.style.width = `${charge.current}%`
      draw()
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  /* 拖拽摩擦 */
  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const toLocal = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      return {
        x: (e.clientX - r.left) * (680 / r.width),
        y: (e.clientY - r.top) * (320 / r.height),
      }
    }
    const down = (e: PointerEvent) => {
      const { x, y } = toLocal(e)
      const { x: px, y: py } = comb.current
      if (x > px - 16 && x < px + 92 && y > py - 16 && y < py + 50) {
        dragging.current = true
        cv.style.cursor = 'grabbing'
        cv.setPointerCapture(e.pointerId)
      }
    }
    const move = (e: PointerEvent) => {
      if (!dragging.current) return
      const { x, y } = toLocal(e)
      const nx = clamp(x - 38, 10, 600)
      const ny = clamp(y - 14, 10, 240)
      if (nx + 38 > 62 && nx + 38 < 244 && ny + 10 > 58 && ny + 10 < 250) {
        charge.current = clamp(charge.current + Math.abs(nx - comb.current.x) * 0.5, 0, 100)
      }
      comb.current = { x: nx, y: ny }
    }
    const up = () => {
      dragging.current = false
      cv.style.cursor = 'grab'
    }
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  const wet = () => {
    charge.current = 0
    bits.current.forEach((b) => { b.stuck = false; b.vy = -1.5 })
    setWetText('已打湿 · 电荷随水流走了')
    window.setTimeout(() => setWetText('打湿梳子'), 1600)
  }

  const reset = () => {
    charge.current = 0
    comb.current = { x: 140, y: 120 }
    bits.current = makeBits()
  }

  const goNext = () => {
    if (!note.trim()) {
      setNoteErr(true)
      return
    }
    setNoteErr(false)
    onNext()
  }

  return (
    <section className="stage show">
      <div className="tag">实验</div>
      <h2>实验台</h2>
      <p>器材：毛衣、塑料梳、碎纸屑。怎么用由你决定。</p>
      <canvas ref={canvasRef} width={680} height={320} style={{ touchAction: 'none', cursor: 'grab' }} />
      <div className="labbar">
        <div className="meter">
          <span className="muted">梳子上的神秘积累物</span>
          <div className="track"><div className="fill" ref={fillRef} /></div>
        </div>
        <button className="mini" onClick={wet}>{wetText}</button>
        <button className="mini" onClick={reset}>复位</button>
      </div>

      {hintN > 0 && (
        <div
          className="hintbox show"
          dangerouslySetInnerHTML={{
            __html: hintN <= HINTS.length
              ? `<b>提示 ${hintN}/2：</b>${HINTS[hintN - 1]}`
              : '<b>提示已用完。</b>把你已经看到的写进记录本就行——不完整也没关系。',
          }}
        />
      )}
      <div style={{ marginTop: 8 }}>
        <button
          className="mini"
          disabled={hintN > HINTS.length}
          onClick={() => setHintN((n) => n + 1)}
        >
          我需要提示（共 2 条，用完即止）
        </button>
      </div>

      <div className="notebook">
        <h3>实验记录本</h3>
        <p className="muted" style={{ marginBottom: 10 }}>
          把你的尝试和观察写在这里——这是你的实验记录，最后的实验报告会用到它。
        </p>
        <textarea
          value={note}
          onChange={(e) => { onNote(e.target.value); if (noteErr) setNoteErr(false) }}
          placeholder={
            noteErr
              ? '先在本子上写下至少一句你的观察，再继续……'
              : '你做了哪些尝试？分别发生了什么？写下你观察到的规律……'
          }
          style={noteErr ? { borderColor: '#e05b4b' } : undefined}
        />
      </div>
      <div className="center">
        <button className="btn" onClick={goNext}>记录完毕 → 说猜想</button>
      </div>
    </section>
  )
}
