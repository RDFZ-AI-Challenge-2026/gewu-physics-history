import { useEffect, useRef } from 'react'
import { drawTorsion, VW, VH, DURATION } from './torsionScene'

interface Props {
  /** 变化时从头重播 */
  playKey?: number
  /** 播完回调 */
  onEnd?: () => void
  /** 直接落到终态（减少动态偏好时用） */
  still?: boolean
}

/**
 * 一块铺满容器的 canvas。
 * 内部用 1600×900 的虚拟坐标系绘制，再按 cover 缩放；
 * 窄屏（手机竖屏）时改为「按高度铺满、以装置为中心」裁两侧。
 */
export function TorsionBalance({ playKey = 0, onEnd, still = false }: Props) {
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
    let cw = 0
    let ch = 0
    let narrow = false

    const resize = () => {
      cw = cv.clientWidth
      ch = cv.clientHeight
      cv.width = Math.max(1, Math.round(cw * dpr))
      cv.height = Math.max(1, Math.round(ch * dpr))
      narrow = cw < 620 || cw / ch < 1
      if (narrow) {
        // 手机竖屏：装置（x≈990, 纵向 190–766）收进上面约 60%，文字留在下方
        scale = Math.min(cw / 560, (ch * 0.46) / 600)
        ox = cw / 2 - 990 * scale
        oy = ch * 0.14 - 190 * scale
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
      still ||
      (typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    let raf = 0
    let start = performance.now()
    let ended = false

    const frame = (now: number) => {
      const t = reduce ? DURATION : (now - start) / 1000
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy)
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, 0, VW, VH)
      ctx.clip()
      drawTorsion(ctx, t, { labels: !narrow })
      ctx.restore()

      if (!reduce && t >= DURATION) {
        if (!ended) {
          ended = true
          onEnd?.()
        }
        return
      }
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey, still])

  return <canvas ref={ref} className="cs-canvas" aria-hidden="true" />
}
