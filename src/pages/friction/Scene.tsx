import { useCallback, useEffect, useRef } from 'react'

const ease = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

/**
 * 第 1 屏 · 现象：梳头 → 靠近纸屑 → 纸屑跳起。
 * 画面与节奏完全照搬 legacy/game-friction.html 的 drawScene1。
 */
export default function Scene({ onNext }: { onNext: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef(0)
  const tRef = useRef(0)
  const playingRef = useRef(false)
  const papersRef = useRef(
    Array.from({ length: 7 }, (_, i) => ({
      x: 470 + (i % 4) * 46,
      y: 238 + Math.floor(i / 4) * 30,
      ph: Math.random() * 6,
    })),
  )

  const draw = useCallback((t: number) => {
    const cv = canvasRef.current
    const x1 = cv?.getContext('2d')
    if (!cv || !x1) return
    x1.clearRect(0, 0, 680, 300)
    x1.fillStyle = '#f6f6f7'
    x1.fillRect(0, 0, 680, 300)
    const hx = 150
    const hy = 118
    x1.fillStyle = '#17181c'
    x1.beginPath()
    x1.arc(hx, hy, 52, Math.PI * 0.95, Math.PI * 2.05)
    x1.fill()
    x1.fillStyle = '#e9c39a'
    x1.beginPath()
    x1.arc(hx, hy + 8, 44, 0, 7)
    x1.fill()
    x1.fillStyle = '#17181c'
    x1.beginPath()
    x1.arc(hx - 18, hy + 2, 3.4, 0, 7)
    x1.fill()
    const p = t < 0.55 ? t / 0.55 : 1
    const cx = 70 + ease(p) * 190
    const cy = 64 + Math.sin(p * 22) * 7
    x1.fillStyle = '#2c2e33'
    roundRect(x1, cx, cy, 76, 18, 4)
    x1.fill()
    for (let i = 0; i < 8; i++) x1.fillRect(cx + 5 + i * 9, cy + 18, 3.5, 12)
    const fly = t < 0.7 ? 0 : ease(clamp((t - 0.7) / 0.3, 0, 1))
    papersRef.current.forEach((pp) => {
      const fx = pp.x + (cx + 38 - pp.x) * fly
      const fy = pp.y + (cy + 40 - pp.y) * fly + Math.sin(t * 14 + pp.ph) * 3 * (1 - fly)
      x1.save()
      x1.translate(fx, fy)
      x1.rotate(pp.ph + t * (fly * 2.2 + 0.05))
      x1.fillStyle = '#b8b0a0'
      x1.fillRect(-8, -5, 16, 10)
      x1.restore()
    })
    x1.strokeStyle = '#e0e0e2'
    x1.beginPath()
    x1.moveTo(60, 272)
    x1.lineTo(620, 272)
    x1.stroke()
    x1.fillStyle = '#8b8b90'
    x1.font = '13px sans-serif'
    x1.textAlign = 'center'
    x1.fillText(t < 0.55 ? '梳头……' : t < 0.7 ? '靠近纸屑……' : '它们自己跳了起来', 340, 295)
  }, [])

  const play = useCallback(() => {
    tRef.current = 0
    playingRef.current = true
    const loop = () => {
      tRef.current += 0.006
      draw(Math.min(tRef.current, 1))
      if (tRef.current < 1.05 && playingRef.current) {
        rafRef.current = requestAnimationFrame(loop)
      } else {
        playingRef.current = false
      }
    }
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(loop)
  }, [draw])

  useEffect(() => {
    draw(0)
    play()
    return () => {
      playingRef.current = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [draw, play])

  return (
    <section className="stage show">
      <div className="tag">现象</div>
      <h2>先看一件怪事</h2>
      <p>用塑料梳子梳几分钟头发，再把它凑近桌上的碎纸屑——</p>
      <canvas ref={canvasRef} width={680} height={300} />
      <div className="center">
        <button className="btn ghost" onClick={play}>▶ 再看一遍</button>
      </div>
      <p style={{ marginTop: 18 }}>
        纸屑没有生命，梳子也没碰到它们，它们却自己跳了起来。两件物体之间明明是空的，什么都没有。
      </p>
      <div className="center">
        <button className="btn" onClick={onNext}>我有个问题想问 →</button>
      </div>
    </section>
  )
}
