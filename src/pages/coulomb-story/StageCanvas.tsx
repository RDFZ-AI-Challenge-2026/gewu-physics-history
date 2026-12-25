import { useEffect, useRef } from 'react'
import { VW, VH } from './kit'

export interface SceneDef {
  /** 装置在虚拟画布里的范围（手机竖屏时按这一块取景） */
  frame: { x: number; y: number; w: number; h: number }
  /** 播完停住的时长（秒）；不给则一直循环 */
  duration?: number
  /** labels=false 时（窄屏）可不画画布上的标注 */
  draw: (ctx: CanvasRenderingContext2D, t: number, o: { labels: boolean }) => void
}

export function StageCanvas({ scene }: { scene: SceneDef }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let scale = 1
    let ox = 0
    let oy = 0
    let narrow = false

    const resize = () => {
      const cw = cv.clientWidth
      const ch = cv.clientHeight
      cv.width = Math.max(1, Math.round(cw * dpr))
      cv.height = Math.max(1, Math.round(ch * dpr))
      narrow = cw < 760 || cw / ch < 1.05
      if (narrow) {
        const f = scene.frame
        scale = Math.min((cw * 0.96) / f.w, (ch * 0.47) / f.h)
        ox = cw / 2 - (f.x + f.w / 2) * scale
        oy = ch * 0.32 - (f.y + f.h / 2) * scale
      } else {
        scale = Math.max(cw / VW, ch / VH)
        ox = cw / 2 - (VW / 2) * scale
        oy = ch / 2 - (VH / 2) * scale
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const dur = scene.duration ?? 0
    let raf = 0
    const start = performance.now()

    const frame = (now: number) => {
      const raw = (now - start) / 1000
      const t = reduce ? (dur || 10) : dur ? Math.min(raw, dur) : raw

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy)
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, 0, VW, VH)
      ctx.clip()
      scene.draw(ctx, t, { labels: !narrow })
      ctx.restore()

      if (reduce) return
      if (dur && raw >= dur) return
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [scene])

  return <canvas ref={ref} className="cx-canvas" aria-hidden="true" />
}
