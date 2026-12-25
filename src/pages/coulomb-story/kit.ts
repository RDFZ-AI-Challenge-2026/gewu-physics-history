/**
 * 画布共用件：背景、浮尘、辉光、铜球、火花、标注、读数。
 * 所有场景都在 1600×900 的虚拟坐标里画，由 StageCanvas 负责缩放。
 */
export type Ctx = CanvasRenderingContext2D

export const VW = 1600
export const VH = 900

export const SERIF = '"Songti SC","STSong","Noto Serif SC","Source Han Serif SC","SimSun",serif'
export const SANS = '"PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif'
export const NUM = '"Baskerville","Georgia","Times New Roman",serif'

export const clamp = (v: number) => Math.max(0, Math.min(1, v))
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u
export const easeOut = (u: number) => 1 - Math.pow(1 - u, 3)
export const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)

export const gold = (a: number) => `rgba(214,182,118,${a})`
export const ivory = (a: number) => `rgba(236,229,214,${a})`
export const cool = (a: number) => `rgba(150,196,255,${a})`

/* ── 背景：藏青暗场 ───────────────────── */
export function sceneBg(ctx: Ctx, cx = 1000, cy = 430) {
  ctx.fillStyle = '#07121f'
  ctx.fillRect(0, 0, VW, VH)
  const g = ctx.createRadialGradient(cx, cy, 40, cx, cy + 20, 880)
  g.addColorStop(0, '#1c324b')
  g.addColorStop(0.42, '#0f2033')
  g.addColorStop(1, '#060e18')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VW, VH)
  const c = ctx.createRadialGradient(380, 80, 10, 380, 80, 620)
  c.addColorStop(0, 'rgba(150,190,230,0.05)')
  c.addColorStop(1, 'rgba(150,190,230,0)')
  ctx.fillStyle = c
  ctx.fillRect(0, 0, VW, VH)
}

/* ── 浮尘 ─────────────────────────────── */
const frac = (v: number) => v - Math.floor(v)

export function dust(
  ctx: Ctx,
  t: number,
  seed = 1,
  opts: { x?: number; y?: number; w?: number; h?: number; n?: number } = {},
) {
  const { x = 560, y = 100, w = 980, h = 740, n = 46 } = opts
  for (let i = 0; i < n; i++) {
    const r = (k: number) => frac(Math.sin((i + seed * 17) * 91.7 + k * 47.3) * 43758.5453)
    const bx = x + r(1) * w
    const by = y + r(2) * h
    const rad = 0.7 + r(3) * 1.5
    const a = 0.05 + r(4) * 0.13
    const ph = r(5) * 6.28
    const sp = 0.25 + r(6) * 0.5
    const amp = 6 + r(7) * 18
    const px = bx + Math.sin(t * sp + ph) * amp
    const py = by - (((t * 5 + ph * 10) % 40) | 0)
    const alpha = a * (0.55 + 0.45 * Math.sin(t * 0.9 + ph))
    if (alpha <= 0.01) continue
    ctx.beginPath()
    ctx.fillStyle = `rgba(220,228,240,${alpha.toFixed(3)})`
    ctx.arc(px, py, rad, 0, Math.PI * 2)
    ctx.fill()
  }
}

/* ── 铜球 / 银球 ─────────────────────── */
export function ball(ctx: Ctx, x: number, y: number, r: number, warm = true) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.42, r * 0.12, x, y, r * 1.06)
  if (warm) {
    g.addColorStop(0, '#fff3d0')
    g.addColorStop(0.3, '#e9bd6a')
    g.addColorStop(0.68, '#a4742c')
    g.addColorStop(1, '#4a3010')
  } else {
    g.addColorStop(0, '#f4f7fa')
    g.addColorStop(0.4, '#b9c2cc')
    g.addColorStop(1, '#3a4450')
  }
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(20,12,4,0.5)'
  ctx.lineWidth = 0.8
  ctx.stroke()
}

/* ── 电荷辉光 ─────────────────────────── */
export function glow(ctx: Ctx, x: number, y: number, amp: number, radius = 46, rgb: [number, number, number] = [150, 200, 255]) {
  if (amp <= 0.01) return
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const [r, g, b] = rgb
  const gr = ctx.createRadialGradient(x, y, 2, x, y, radius)
  gr.addColorStop(0, `rgba(${r},${g},${b},${(0.34 * amp).toFixed(3)})`)
  gr.addColorStop(0.4, `rgba(${r - 30},${g - 30},${b - 20},${(0.12 * amp).toFixed(3)})`)
  gr.addColorStop(1, 'rgba(90,150,240,0)')
  ctx.fillStyle = gr
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/* ── 电火花 ───────────────────────────── */
export function spark(ctx: Ctx, x: number, y: number, size: number, alpha: number, t: number, seed = 0) {
  if (alpha <= 0.01) return
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.lineCap = 'round'
  const n = 7
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + seed * 1.3
    const fl = 0.5 + 0.5 * Math.sin(t * 11 + i * 2.3 + seed * 2)
    const len = size * (0.4 + 0.6 * fl)
    ctx.strokeStyle = `rgba(196,224,255,${(alpha * 0.8 * (0.45 + 0.55 * fl)).toFixed(3)})`
    ctx.lineWidth = 1.3
    ctx.beginPath()
    ctx.moveTo(x + Math.cos(a) * size * 0.14, y + Math.sin(a) * size * 0.14)
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len)
    ctx.stroke()
  }
  const g = ctx.createRadialGradient(x, y, 0, x, y, size * 0.9)
  g.addColorStop(0, `rgba(224,240,255,${Math.min(1, alpha * 0.9).toFixed(3)})`)
  g.addColorStop(0.45, `rgba(140,186,255,${(alpha * 0.35).toFixed(3)})`)
  g.addColorStop(1, 'rgba(90,150,240,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, size * 0.9, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/* ── 细线 ─────────────────────────────── */
export function hairline(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, a = 0.3, w = 0.8, dash?: number[]) {
  ctx.save()
  if (dash) ctx.setLineDash(dash)
  ctx.strokeStyle = gold(a)
  ctx.lineWidth = w
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
  ctx.restore()
}

/* ── 箭头 ─────────────────────────────── */
export function arrow(
  ctx: Ctx,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  o: { color?: string; width?: number; head?: number } = {},
) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const head = o.head ?? 8
  ctx.save()
  ctx.strokeStyle = o.color ?? gold(0.8)
  ctx.fillStyle = o.color ?? gold(0.8)
  ctx.lineWidth = o.width ?? 1.4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2 - ux * head * 0.8, y2 - uy * head * 0.8)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - ux * head - uy * head * 0.42, y2 - uy * head + ux * head * 0.42)
  ctx.lineTo(x2 - ux * head + uy * head * 0.42, y2 - uy * head - ux * head * 0.42)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/* ── 细字标注 ─────────────────────────── */
export function label(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  o: { align?: CanvasTextAlign; size?: number; alpha?: number; color?: string; sans?: boolean } = {},
) {
  ctx.save()
  ctx.font = `${o.size ?? 13}px ${o.sans ? SANS : SERIF}`
  ctx.textAlign = o.align ?? 'left'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = o.color ?? gold(o.alpha ?? 0.64)
  ctx.fillText(text, x, y)
  ctx.restore()
}

/* ── 读数：小标签 + 大数字 ─────────────── */
export function readout(
  ctx: Ctx,
  x: number,
  y: number,
  lbl: string,
  value: string,
  o: { alpha?: number; align?: CanvasTextAlign; unit?: string; size?: number } = {},
) {
  const a = o.alpha ?? 1
  if (a <= 0.01) return
  const size = o.size ?? 25
  const align = o.align ?? 'left'
  ctx.save()
  ctx.textAlign = align
  ctx.textBaseline = 'alphabetic'
  ctx.font = `${size}px ${NUM}`
  ctx.fillStyle = `rgba(246,228,176,${(0.94 * a).toFixed(3)})`
  ctx.fillText(value, x, y)
  const w = ctx.measureText(value).width
  if (o.unit) {
    ctx.font = `12px ${SERIF}`
    ctx.fillStyle = gold(0.68 * a)
    ctx.fillText(o.unit, align === 'right' ? x - w - 5 : x + w + 5, y - 1)
  }
  ctx.font = `11.5px ${SANS}`
  ctx.fillStyle = gold(0.62 * a)
  ctx.fillText(lbl, x, y - size - 4)
  ctx.restore()
}

/* ── 暗角 ─────────────────────────────── */
export function vignette(ctx: Ctx, cx = 1000, cy = 440, strength = 0.78) {
  const g = ctx.createRadialGradient(cx, cy, 240, cx, cy, 900)
  g.addColorStop(0, 'rgba(2,7,13,0)')
  g.addColorStop(0.55, 'rgba(2,7,13,0.16)')
  g.addColorStop(1, `rgba(2,6,12,${strength})`)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VW, VH)
}

/* ── 细颗粒 ───────────────────────────── */
let grainPattern: CanvasPattern | null | undefined
export function grain(ctx: Ctx, alpha = 0.5) {
  if (grainPattern === undefined) {
    const c = document.createElement('canvas')
    c.width = 160
    c.height = 160
    const g = c.getContext('2d')
    if (!g) {
      grainPattern = null
    } else {
      const img = g.createImageData(160, 160)
      let seed = 20251225
      for (let i = 0; i < img.data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0
        const v = 170 + ((seed >>> 24) % 70)
        img.data[i] = v
        img.data[i + 1] = v
        img.data[i + 2] = v
        img.data[i + 3] = 10 + ((seed >>> 17) % 22)
      }
      g.putImageData(img, 0, 0)
      grainPattern = ctx.createPattern(c, 'repeat')
    }
  }
  if (!grainPattern) return
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = grainPattern
  ctx.fillRect(0, 0, VW, VH)
  ctx.restore()
}

/* ── 开场淡入 ─────────────────────────── */
export function fadeIn(ctx: Ctx, t: number, dur = 0.75) {
  const f = 1 - easeOut(clamp(t / dur))
  if (f > 0.001) {
    ctx.fillStyle = `rgba(7,18,31,${f.toFixed(3)})`
    ctx.fillRect(0, 0, VW, VH)
  }
}

/* ── 一般物体下的投影 ─────────────────── */
export function shadow(ctx: Ctx, x: number, y: number, rx: number, ry: number, a = 0.5) {
  const s = ctx.createRadialGradient(x, y, 4, x, y, rx)
  s.addColorStop(0, `rgba(0,0,0,${a})`)
  s.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(1, ry / rx)
  ctx.translate(-x, -y)
  ctx.fillStyle = s
  ctx.beginPath()
  ctx.arc(x, y, rx, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}
