/**
 * 库仑电扭秤 —— 全程序绘制的装置场景。
 * 虚拟画布 1600×900，调用方负责按 cover 缩放。
 * 时间线（秒，只播一次，播完停在终态）：
 *   0.0–0.8  画面淡入
 *   0.8–2.3  右边托杆上的同号小球推进缸内
 *   2.45–3.5 横杆被推开，偏角到位
 *   4.25–6.4 拧动顶上旋钮，刻度环指针转，横杆被拧回零位
 *   6.4 以后 停住
 */

export const VW = 1600
export const VH = 900

type Ctx = CanvasRenderingContext2D

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const lerp = (a: number, b: number, u: number) => a + (b - a) * u
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3)
const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)

/* ── 几何 ─────────────────────────────── */
const CX = 990
const JAR_L = 835
const JAR_R = 1145
const JAR_TOP = 300
const JAR_BOT = 700
const JAR_RY = 40
const DIAL_Y = 258
const DIAL_RX = 152
const DIAL_RY = 38
const BEAM_Y = 548
const BEAM_L = 90
const K = 0.62 // 水平面投影的纵向压缩
const BALL_R = 15
const PHI_MAX = (28 * Math.PI) / 180
const TWIST_MAX = (64 * Math.PI) / 180
const FIXED_FAR = 1284
const FIXED_NEAR = 1124
export const DURATION = 8.2

const SERIF = '"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",serif'
const GOLD = 'rgba(214,182,118,'

/* ── 浮尘（确定性，不随帧变化） ───────────── */
const MOTES = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 91.7 + n * 47.3) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    x: 640 + r(1) * 720,
    y: 200 + r(2) * 520,
    rad: 0.7 + r(3) * 1.5,
    a: 0.05 + r(4) * 0.14,
    ph: r(5) * 6.28,
    sp: 0.25 + r(6) * 0.55,
    amp: 6 + r(7) * 18,
  }
})

/* ── 背景 ─────────────────────────────── */
function drawBackground(ctx: Ctx) {
  ctx.fillStyle = '#07121f'
  ctx.fillRect(0, 0, VW, VH)

  const g = ctx.createRadialGradient(CX - 60, 400, 40, CX - 60, 420, 860)
  g.addColorStop(0, '#1c324b')
  g.addColorStop(0.42, '#0f2033')
  g.addColorStop(1, '#060e18')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VW, VH)

  // 左上方一点冷光，像从高窗进来的
  const c = ctx.createRadialGradient(380, 80, 10, 380, 80, 620)
  c.addColorStop(0, 'rgba(150,190,230,0.055)')
  c.addColorStop(1, 'rgba(150,190,230,0)')
  ctx.fillStyle = c
  ctx.fillRect(0, 0, VW, VH)
}

function drawMotes(ctx: Ctx, t: number) {
  for (const m of MOTES) {
    const y = m.y - ((t * 6 + m.ph * 10) % 40)
    const x = m.x + Math.sin(t * m.sp + m.ph) * m.amp
    const a = m.a * (0.55 + 0.45 * Math.sin(t * 0.9 + m.ph))
    if (a <= 0.01) continue
    ctx.beginPath()
    ctx.fillStyle = `rgba(220,228,240,${a.toFixed(3)})`
    ctx.arc(x, y, m.rad, 0, Math.PI * 2)
    ctx.fill()
  }
}

/* ── 底座 ─────────────────────────────── */
function drawBase(ctx: Ctx) {
  // 投影
  const sh = ctx.createRadialGradient(CX, 742, 20, CX, 742, 300)
  sh.addColorStop(0, 'rgba(0,0,0,0.55)')
  sh.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.save()
  ctx.translate(CX, 742)
  ctx.scale(1, 0.26)
  ctx.translate(-CX, -742)
  ctx.fillStyle = sh
  ctx.beginPath()
  ctx.arc(CX, 742, 300, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // 底盘侧壁
  const side = ctx.createLinearGradient(JAR_L - 60, 0, JAR_R + 60, 0)
  side.addColorStop(0, '#17130d')
  side.addColorStop(0.35, '#3b2f1d')
  side.addColorStop(0.55, '#2a2114')
  side.addColorStop(1, '#0e0b07')
  ctx.fillStyle = side
  ctx.beginPath()
  ctx.ellipse(CX, 720, 208, 46, 0, 0, Math.PI)
  ctx.closePath()
  ctx.fill()
  ctx.fillRect(CX - 208, 706, 416, 14)

  // 顶面
  const top = ctx.createLinearGradient(CX - 208, 690, CX + 208, 740)
  top.addColorStop(0, '#2a2116')
  top.addColorStop(0.45, '#4a3a24')
  top.addColorStop(0.6, '#3a2d1b')
  top.addColorStop(1, '#1b150d')
  ctx.fillStyle = top
  ctx.beginPath()
  ctx.ellipse(CX, 706, 208, 46, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(214,182,118,0.22)'
  ctx.lineWidth = 1.2
  ctx.stroke()

  // 内圈（车木的痕迹）
  ctx.beginPath()
  ctx.ellipse(CX, 706, 150, 33, 0, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(214,182,118,0.10)'
  ctx.lineWidth = 1
  ctx.stroke()

  // 顶面高光弧
  ctx.beginPath()
  ctx.ellipse(CX, 706, 200, 42, 0, Math.PI * 1.08, Math.PI * 1.55)
  ctx.strokeStyle = 'rgba(232,204,148,0.16)'
  ctx.lineWidth = 2
  ctx.stroke()
}

/* ── 玻璃缸 ───────────────────────────── */
function jarPath(ctx: Ctx) {
  ctx.beginPath()
  ctx.moveTo(JAR_L, JAR_TOP)
  ctx.lineTo(JAR_L, JAR_BOT)
  ctx.ellipse(CX, JAR_BOT, 155, JAR_RY, 0, Math.PI, 0, true)
  ctx.lineTo(JAR_R, JAR_TOP)
  ctx.ellipse(CX, JAR_TOP, 155, JAR_RY, 0, 0, Math.PI, true)
  ctx.closePath()
}

function drawJarBody(ctx: Ctx) {
  jarPath(ctx)
  const g = ctx.createLinearGradient(0, JAR_TOP, 0, JAR_BOT + JAR_RY)
  g.addColorStop(0, 'rgba(140,180,220,0.03)')
  g.addColorStop(0.55, 'rgba(130,170,215,0.05)')
  g.addColorStop(1, 'rgba(140,182,228,0.085)')
  ctx.fillStyle = g
  ctx.fill()
}

function drawJarGlass(ctx: Ctx) {
  ctx.save()
  jarPath(ctx)
  ctx.clip()

  // 左缘反光
  const l = ctx.createLinearGradient(JAR_L, 0, JAR_L + 46, 0)
  l.addColorStop(0, 'rgba(196,224,255,0.20)')
  l.addColorStop(0.35, 'rgba(180,214,250,0.07)')
  l.addColorStop(1, 'rgba(180,214,250,0)')
  ctx.fillStyle = l
  ctx.fillRect(JAR_L, JAR_TOP - 40, 60, JAR_BOT - JAR_TOP + 80)

  // 右缘反光（窄）
  const r = ctx.createLinearGradient(JAR_R - 26, 0, JAR_R, 0)
  r.addColorStop(0, 'rgba(180,214,250,0)')
  r.addColorStop(1, 'rgba(186,218,252,0.14)')
  ctx.fillStyle = r
  ctx.fillRect(JAR_R - 26, JAR_TOP - 40, 26, JAR_BOT - JAR_TOP + 80)

  // 一道竖向高光
  const hl = ctx.createLinearGradient(0, JAR_TOP + 30, 0, JAR_BOT - 60)
  hl.addColorStop(0, 'rgba(226,242,255,0)')
  hl.addColorStop(0.28, 'rgba(226,242,255,0.14)')
  hl.addColorStop(0.75, 'rgba(226,242,255,0.08)')
  hl.addColorStop(1, 'rgba(226,242,255,0)')
  ctx.fillStyle = hl
  ctx.beginPath()
  ctx.ellipse(JAR_L + 62, (JAR_TOP + JAR_BOT) / 2 + 20, 7, 150, 0.02, 0, Math.PI * 2)
  ctx.fill()

  // 极细的第二道
  ctx.fillStyle = 'rgba(226,242,255,0.07)'
  ctx.beginPath()
  ctx.ellipse(JAR_L + 80, (JAR_TOP + JAR_BOT) / 2 + 46, 2.4, 104, 0.02, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()

  // 边缘线
  ctx.strokeStyle = 'rgba(180,214,250,0.22)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(JAR_L, JAR_TOP)
  ctx.lineTo(JAR_L, JAR_BOT)
  ctx.moveTo(JAR_R, JAR_TOP)
  ctx.lineTo(JAR_R, JAR_BOT)
  ctx.stroke()

  // 底缘弧
  ctx.beginPath()
  ctx.ellipse(CX, JAR_BOT, 155, JAR_RY, 0, 0.06, Math.PI - 0.06)
  ctx.strokeStyle = 'rgba(190,220,255,0.16)'
  ctx.lineWidth = 1.4
  ctx.stroke()

  // 缸壁右缘一个小孔：托杆从这儿伸进去
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(JAR_R, BEAM_Y, 5, 21, 0, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(3,8,14,0.62)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(214,182,118,0.3)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.restore()
}

/* ── 顶部黄铜盖 + 刻度环 + 旋钮 ─────────── */
function drawTopAssembly(ctx: Ctx, twist: number) {
  // 盖的柱面
  const body = ctx.createLinearGradient(JAR_L + 8, 0, JAR_R - 8, 0)
  body.addColorStop(0, '#191207')
  body.addColorStop(0.16, '#4a3818')
  body.addColorStop(0.36, '#8b6c35')
  body.addColorStop(0.55, '#644c22')
  body.addColorStop(0.78, '#3e2e13')
  body.addColorStop(1, '#140d05')
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.moveTo(JAR_L + 8, DIAL_Y)
  ctx.lineTo(JAR_L + 8, JAR_TOP)
  ctx.ellipse(CX, JAR_TOP, 147, 37, 0, Math.PI, 0, true)
  ctx.lineTo(JAR_R - 8, DIAL_Y)
  ctx.ellipse(CX, DIAL_Y, 147, 37, 0, 0, Math.PI, true)
  ctx.closePath()
  ctx.fill()

  // 盖底缘亮线
  ctx.beginPath()
  ctx.ellipse(CX, JAR_TOP, 150, 37, 0, 0.08, Math.PI - 0.08)
  ctx.strokeStyle = 'rgba(238,206,140,0.35)'
  ctx.lineWidth = 1.4
  ctx.stroke()

  // 刻度盘面
  const face = ctx.createLinearGradient(0, DIAL_Y - DIAL_RY, 0, DIAL_Y + DIAL_RY)
  face.addColorStop(0, '#5d4820')
  face.addColorStop(0.45, '#46351a')
  face.addColorStop(1, '#241a0a')
  ctx.fillStyle = face
  ctx.beginPath()
  ctx.ellipse(CX, DIAL_Y, DIAL_RX, DIAL_RY, 0, 0, Math.PI * 2)
  ctx.fill()

  // 盘面外圈
  ctx.strokeStyle = 'rgba(244,216,154,0.72)'
  ctx.lineWidth = 2
  ctx.stroke()

  // 内圈细线
  ctx.beginPath()
  ctx.ellipse(CX, DIAL_Y, DIAL_RX * 0.78, DIAL_RY * 0.78, 0, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(240,210,150,0.20)'
  ctx.lineWidth = 1
  ctx.stroke()

  // 刻度：120 格，每 10 格一长
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2
    const major = i % 10 === 0
    const r1 = major ? 0.82 : 0.89
    const r2 = 0.97
    ctx.beginPath()
    ctx.moveTo(CX + Math.cos(a) * DIAL_RX * r1, DIAL_Y + Math.sin(a) * DIAL_RY * r1)
    ctx.lineTo(CX + Math.cos(a) * DIAL_RX * r2, DIAL_Y + Math.sin(a) * DIAL_RY * r2)
    ctx.strokeStyle = major ? 'rgba(252,232,180,0.85)' : 'rgba(244,220,168,0.44)'
    ctx.lineWidth = major ? 1.5 : 0.9
    ctx.stroke()
  }

  // 指针（从顶上 12 点起，顺时针转）
  const pa = -Math.PI / 2 + twist
  const px = CX + Math.cos(pa) * DIAL_RX * 0.93
  const py = DIAL_Y + Math.sin(pa) * DIAL_RY * 0.93

  ctx.save()
  ctx.strokeStyle = 'rgba(255,240,200,0.95)'
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.shadowColor = 'rgba(255,214,130,0.85)'
  ctx.shadowBlur = 12
  ctx.beginPath()
  ctx.moveTo(CX - Math.cos(pa) * 10, DIAL_Y - Math.sin(pa) * 4)
  ctx.lineTo(px, py)
  ctx.stroke()

  ctx.fillStyle = '#fff0c4'
  ctx.beginPath()
  ctx.arc(px, py, 3.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // 中心轴帽
  ctx.fillStyle = '#d9bd7c'
  ctx.beginPath()
  ctx.ellipse(CX, DIAL_Y, 6, 3, 0, 0, Math.PI * 2)
  ctx.fill()

  // 旋钮：短轴 + 圆钮
  const stem = ctx.createLinearGradient(CX - 8, 0, CX + 8, 0)
  stem.addColorStop(0, '#3d2e13')
  stem.addColorStop(0.45, '#c3a05a')
  stem.addColorStop(1, '#33260f')
  ctx.fillStyle = stem
  ctx.fillRect(CX - 7, 212, 14, 22)

  const knob = ctx.createLinearGradient(CX - 34, 0, CX + 34, 0)
  knob.addColorStop(0, '#2a1f0c')
  knob.addColorStop(0.25, '#9c7c3d')
  knob.addColorStop(0.5, '#e0c280')
  knob.addColorStop(0.72, '#8c6e34')
  knob.addColorStop(1, '#241a0a')
  ctx.fillStyle = knob
  ctx.beginPath()
  ctx.moveTo(CX - 32, 200)
  ctx.lineTo(CX - 32, 212)
  ctx.ellipse(CX, 212, 32, 9, 0, Math.PI, 0, true)
  ctx.lineTo(CX + 32, 200)
  ctx.ellipse(CX, 200, 32, 9, 0, 0, Math.PI, true)
  ctx.closePath()
  ctx.fill()

  // 钮顶
  const knobTop = ctx.createLinearGradient(CX - 32, 190, CX + 32, 208)
  knobTop.addColorStop(0, '#b08f4c')
  knobTop.addColorStop(0.5, '#e8cf95')
  knobTop.addColorStop(1, '#8a6c32')
  ctx.fillStyle = knobTop
  ctx.beginPath()
  ctx.ellipse(CX, 200, 32, 9, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,238,196,0.35)'
  ctx.lineWidth = 1
  ctx.stroke()

  // 钮顶的转动标记：让旋转看得见
  const ka = -Math.PI / 2 + twist
  ctx.beginPath()
  ctx.moveTo(CX + Math.cos(ka) * 6, 200 + Math.sin(ka) * 2)
  ctx.lineTo(CX + Math.cos(ka) * 26, 200 + Math.sin(ka) * 7.5)
  ctx.strokeStyle = 'rgba(58,40,12,0.75)'
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.stroke()
}

/* ── 银丝 ─────────────────────────────── */
function drawFiber(ctx: Ctx, t: number) {
  const g = ctx.createLinearGradient(0, DIAL_Y, 0, BEAM_Y)
  g.addColorStop(0, 'rgba(236,240,245,0.62)')
  g.addColorStop(0.5, 'rgba(214,224,236,0.34)')
  g.addColorStop(1, 'rgba(206,218,232,0.22)')
  ctx.strokeStyle = g
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(CX, DIAL_Y + 8)
  ctx.lineTo(CX, BEAM_Y)
  ctx.stroke()

  // 沿丝滑动的一丝反光
  const yy = DIAL_Y + 20 + ((t * 46) % (BEAM_Y - DIAL_Y - 30))
  const hg = ctx.createLinearGradient(0, yy - 18, 0, yy + 18)
  hg.addColorStop(0, 'rgba(255,255,255,0)')
  hg.addColorStop(0.5, 'rgba(255,255,255,0.6)')
  hg.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.strokeStyle = hg
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(CX, yy - 18)
  ctx.lineTo(CX, yy + 18)
  ctx.stroke()
}

/* ── 小球（铜质） ─────────────────────── */
function drawBall(ctx: Ctx, x: number, y: number, r: number, warm = true) {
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
function drawGlow(ctx: Ctx, x: number, y: number, amp: number) {
  if (amp <= 0.01) return
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const g = ctx.createRadialGradient(x, y, 2, x, y, 46)
  g.addColorStop(0, `rgba(150,200,255,${(0.34 * amp).toFixed(3)})`)
  g.addColorStop(0.4, `rgba(110,170,255,${(0.12 * amp).toFixed(3)})`)
  g.addColorStop(1, 'rgba(90,150,240,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, 46, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/* ── 横杆 ─────────────────────────────── */
function drawBeam(ctx: Ctx, phi: number) {
  // 摆动轨迹（很淡的虚线弧）
  ctx.save()
  ctx.setLineDash([3, 7])
  ctx.strokeStyle = 'rgba(240,222,176,0.16)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.ellipse(CX, BEAM_Y, BEAM_L, BEAM_L * K, 0, 0, PHI_MAX + 0.06)
  ctx.stroke()
  ctx.restore()

  const rx = CX + BEAM_L * Math.cos(phi)
  const ry = BEAM_Y + BEAM_L * Math.sin(phi) * K
  const lx = CX - BEAM_L * Math.cos(phi)
  const ly = BEAM_Y - BEAM_L * Math.sin(phi) * K

  // 杆身
  ctx.lineCap = 'round'
  ctx.strokeStyle = '#6d5221'
  ctx.lineWidth = 5.4
  ctx.beginPath()
  ctx.moveTo(lx, ly)
  ctx.lineTo(rx, ry)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(233,204,146,0.85)'
  ctx.lineWidth = 2.4
  ctx.beginPath()
  ctx.moveTo(lx, ly - 0.8)
  ctx.lineTo(rx, ry - 0.8)
  ctx.stroke()

  // 左端配重
  drawBall(ctx, lx, ly, 8, true)

  // 右端带电小球
  drawBall(ctx, rx, ry, BALL_R, true)

  return { rx, ry }
}

/* ── 右侧玻璃杆与固定小球 ───────────────── */
function drawFixedSphere(ctx: Ctx, fx: number, glowAmp: number) {
  const fy = BEAM_Y

  // 杆（玻璃/蜡杆，半透明）
  const rodEnd = 1318
  ctx.save()
  ctx.lineCap = 'round'
  ctx.strokeStyle = 'rgba(206,212,220,0.26)'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.moveTo(fx + BALL_R * 0.6, fy)
  ctx.lineTo(rodEnd, fy + 1)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(244,246,250,0.42)'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(fx + BALL_R * 0.6, fy - 2.2)
  ctx.lineTo(rodEnd, fy - 1.2)
  ctx.stroke()
  ctx.restore()

  // 杆右端的小握柄
  ctx.fillStyle = '#2c2114'
  ctx.beginPath()
  ctx.ellipse(rodEnd + 4, fy + 1, 9, 11, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(214,182,118,0.35)'
  ctx.lineWidth = 1
  ctx.stroke()

  // 固定小球
  drawBall(ctx, fx, fy, BALL_R, true)
  drawGlow(ctx, fx, fy, glowAmp)
}

/* ── 标注 ─────────────────────────────── */
function drawLabel(ctx: Ctx, text: string, x: number, y: number, align: CanvasTextAlign, lx1: number, ly1: number, lx2: number, ly2: number) {
  ctx.save()
  ctx.font = `13px ${SERIF}`
  ctx.textAlign = align
  ctx.textBaseline = 'middle'
  ctx.fillStyle = `${GOLD}0.7)`
  ctx.fillText(text, x, y)

  ctx.strokeStyle = `${GOLD}0.38)`
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.moveTo(lx1, ly1)
  ctx.lineTo(lx2, ly2)
  ctx.stroke()
  ctx.restore()
}

/* ── 细颗粒（压一压矢量感） ─────────────── */
let grainPattern: CanvasPattern | null | undefined
function getGrain(ctx: Ctx) {
  if (grainPattern !== undefined) return grainPattern
  const c = document.createElement('canvas')
  c.width = 160
  c.height = 160
  const g = c.getContext('2d')
  if (!g) {
    grainPattern = null
    return null
  }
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
  return grainPattern
}

/* ── 暗角 ─────────────────────────────── */
function drawVignette(ctx: Ctx) {
  const g = ctx.createRadialGradient(CX - 40, 430, 240, CX - 40, 440, 900)
  g.addColorStop(0, 'rgba(2,7,13,0)')
  g.addColorStop(0.55, 'rgba(2,7,13,0.18)')
  g.addColorStop(1, 'rgba(2,6,12,0.78)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VW, VH)
}


/* ── 读数 ─────────────────────────────── */
function drawReadout(ctx: Ctx, x: number, y: number, lbl: string, value: string, unit: string, alpha: number) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '24px "Baskerville","Georgia","Times New Roman",serif'
  ctx.fillStyle = 'rgba(246,228,176,0.94)'
  ctx.fillText(value, x, y)
  const w = ctx.measureText(value).width
  ctx.font = `12px ${SERIF}`
  ctx.fillStyle = 'rgba(214,182,118,0.7)'
  ctx.fillText(unit, x + w + 6, y - 1)
  ctx.font = '11.5px "PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif'
  ctx.fillStyle = 'rgba(214,182,118,0.62)'
  ctx.fillText(lbl, x, y - 29)
  ctx.restore()
}

/* ── 细线 ─────────────────────────────── */
function hairline(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, a: number, w: number) {
  ctx.save()
  ctx.strokeStyle = `rgba(214,182,118,${a})`
  ctx.lineWidth = w
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
  ctx.restore()
}

/* ── 主绘制 ───────────────────────────── */
export function drawTorsion(ctx: Ctx, time: number, opts: { labels?: boolean } = {}) {
  const showLabels = opts.labels !== false
  const t = Math.max(0, time)

  const gl = easeOut(clamp((t - 0.4) / 1.1))
  const ap = easeInOut(clamp((t - 0.8) / 1.5))
  const df = easeOut(clamp((t - 2.45) / 1.05))
  const tw = easeInOut(clamp((t - 4.25) / 2.15))

  const glowAmp = gl * (0.82 + 0.18 * Math.sin(t * 2.1))
  const phi = PHI_MAX * df * (1 - tw)
  const twist = TWIST_MAX * tw
  const fx = lerp(FIXED_FAR, FIXED_NEAR, ap)

  drawBackground(ctx)
  drawMotes(ctx, t)
  drawBase(ctx)
  drawJarBody(ctx)

  // 缸内的东西
  drawFiber(ctx, t)
  const { rx, ry } = drawBeam(ctx, phi)
  drawFixedSphere(ctx, fx, glowAmp)

  // 玻璃在前
  drawJarGlass(ctx)
  drawTopAssembly(ctx, twist)

  // 辉光叠在最上层（玻璃透光的感觉）
  drawGlow(ctx, rx, ry, glowAmp)
  drawGlow(ctx, fx, BEAM_Y, glowAmp * 0.9)

  // 标注与读数
  const la = clamp((t - 1.4) / 0.9)
  if (showLabels && la > 0.01) {
    ctx.save()
    ctx.globalAlpha = la
    drawLabel(ctx, '刻度环 360 格', 806, 226, 'right', 812, 230, 852, 248)
    drawLabel(ctx, '银丝', 842, 386, 'left', 894, 388, 986, 396)
    drawLabel(ctx, '横杆', 770, 612, 'left', 826, 604, 912, 560)
    drawLabel(ctx, '同号电的小球', 1178, 638, 'left', 1174, 630, 1138, 566)

    // 两球距离 r 的标尺
    const rb = clamp((ap - 0.82) / 0.16)
    if (rb > 0.01) {
      const bx = rx
      const by = 596
      const ex = fx
      ctx.globalAlpha = la * rb
      hairline(ctx, bx, by, ex, by, 0.5, 1)
      hairline(ctx, bx, by - 5, bx, by + 5, 0.5, 1)
      hairline(ctx, ex, by - 5, ex, by + 5, 0.5, 1)
      ctx.save()
      ctx.fillStyle = 'rgba(214,182,118,0.72)'
      ctx.font = `italic 14px ${SERIF}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('r', (bx + ex) / 2, by - 13)
      ctx.restore()
    }
    ctx.restore()
  }

  if (showLabels) {
    // 读数一：两球距离 r（单位「格」，与刻度环同一种刻度）
    const ra = clamp((ap - 0.9) / 0.1)
    if (ra > 0.01) drawReadout(ctx, 692, 716, '两球距离 r', '36', '格', ra)
    // 读数二：拧回角 θ
    const ta = clamp((tw - 0.5) / 0.4)
    if (ta > 0.01) drawReadout(ctx, 1182, 322, '拧回角 θ', '36', '格', ta)
  }

  drawVignette(ctx)

  const gp = getGrain(ctx)
  if (gp) {
    ctx.save()
    ctx.globalAlpha = 0.5
    ctx.fillStyle = gp
    ctx.fillRect(0, 0, VW, VH)
    ctx.restore()
  }

  // 画面进入时的淡入
  const fade = 1 - easeOut(clamp(t / 0.75))
  if (fade > 0.001) {
    ctx.fillStyle = `rgba(7,18,31,${fade.toFixed(3)})`
    ctx.fillRect(0, 0, VW, VH)
  }
}
