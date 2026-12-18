import { useEffect, useRef, useState } from 'react'

/** 屏 1：冰壶离手之后还在滑。就一件事，不多讲。 */
export default function Hook({ onNext }: { onNext: () => void }) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const raf = useRef(0)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const dpr = window.devicePixelRatio || 1
    const W = 680, H = 260
    cv.width = W * dpr; cv.height = H * dpr
    const c = cv.getContext('2d')
    if (!c) return
    c.setTransform(dpr, 0, 0, dpr, 0, 0)

    let x = 90, v = 300, last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      x += v * dt
      v *= 1 - 0.06 * dt // 冰面阻力很小，但确实有
      c.clearRect(0, 0, W, H)
      c.fillStyle = '#eef4f8'; c.fillRect(0, 0, W, H)
      c.strokeStyle = '#d5e3ec'; c.lineWidth = 1
      for (let i = 0; i < 8; i++) {
        c.beginPath(); c.moveTo(0, 30 + i * 28); c.lineTo(W, 30 + i * 28); c.stroke()
      }
      c.strokeStyle = '#b9ccd8'; c.lineWidth = 2
      c.beginPath(); c.moveTo(90, 40); c.lineTo(90, 210); c.stroke()
      c.fillStyle = '#7d8a96'; c.font = '12px sans-serif'
      c.fillText('出手线', 96, 60)
      // 壶
      c.fillStyle = '#3a3f45'
      c.beginPath(); c.ellipse(x, 150, 20, 14, 0, 0, Math.PI * 2); c.fill()
      c.fillStyle = '#c94f3d'
      c.fillRect(x - 10, 128, 20, 8)
      c.fillStyle = '#7d8a96'; c.font = '13px sans-serif'
      c.fillText('手已经松开了', 100, 105)
      if (x < W + 30 && v > 12) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [key])

  return (
    <section className="stage show">
      <div className="tag">现象</div>
      <h2>手已经松开了，壶为什么还在走？</h2>
      <canvas ref={ref} style={{ aspectRatio: '680 / 260' }} />
      <p>冰壶离手之后，还能滑出去很远。这一段里没有人推它。</p>
      <p>那它为什么不停下来？</p>
      <div className="labbar">
        <button className="mini" onClick={() => setKey((k) => k + 1)}>再看一遍</button>
        <button className="btn" onClick={onNext}>轮到你了 →</button>
      </div>
    </section>
  )
}
