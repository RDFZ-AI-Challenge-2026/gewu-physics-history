/**
 * 库仑关全部 canvas 画面
 * 从 legacy/game-coulomb.html 照搬，改为纯函数导出；动画状态由调用方管理。
 */

const EASE = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

/* ── 现象：带电棒靠近软木球 ─────────────────────────── */
export function drawPh(c: CanvasRenderingContext2D, t: number) {
  c.clearRect(0, 0, 720, 300)
  c.fillStyle = '#eef1fd'; c.fillRect(0, 0, 720, 300)
  c.strokeStyle = '#e0e0e2'; c.beginPath(); c.moveTo(60, 268); c.lineTo(660, 268); c.stroke()
  c.strokeStyle = '#9a9ba1'; c.lineWidth = 2; c.beginPath(); c.moveTo(455, 40); c.lineTo(455, 95); c.stroke(); c.lineWidth = 1
  const seg = t < 0.42 ? 0 : t < 0.55 ? EASE((t - 0.42) / 0.13) : t < 0.66 ? 1 : 1 - EASE(clamp((t - 0.66) / 0.2, 0, 1))
  const bx = 455 - seg * 95, by = 118
  c.strokeStyle = '#9a9ba1'; c.beginPath(); c.moveTo(455, 95); c.lineTo(bx, by); c.stroke()
  c.fillStyle = '#d8c49a'; c.beginPath(); c.arc(bx, by, 14, 0, 7); c.fill()
  c.fillStyle = '#17181c'; c.beginPath(); c.arc(bx - 4, by - 3, 2, 0, 7); c.fill()
  const rx = t < 0.42 ? EASE(t / 0.42) * 46 : 46
  c.fillStyle = '#2c2e33'; rr(c, 300 - rx, 104, 78, 15, 7); c.fill()
  c.fillStyle = '#55565c'; rr(c, 300 - rx + 8, 109, 20, 5, 2); c.fill()
  if (t > 0.25 && t < 0.42) {
    c.fillStyle = 'rgba(48,86,211,.6)'
    for (let i = 0; i < 4; i++) { const a = Math.random() * 7; c.beginPath(); c.arc((300 - rx + 78 + bx) / 2, 112 + Math.sin(a) * 12, 1.8, 0, 7); c.fill() }
  }
  if (t >= 0.55 && t < 0.72) { c.strokeStyle = 'rgba(181,71,59,.5)'; c.beginPath(); c.moveTo(bx + 16, by); c.lineTo(bx + 60, by); c.stroke() }
  c.fillStyle = '#8b8b90'; c.font = '13px sans-serif'; c.textAlign = 'center'
  c.fillText(t < 0.42 ? '带电棒慢慢靠近……' : t < 0.55 ? '被吸引了……' : t < 0.66 ? '接触的瞬间！' : '竟然被推开了，再也不肯回来', 360, 288)
}

/* ── 五站场景 ─────────────────────────────────────── */
export function scene1(t: number, c: CanvasRenderingContext2D) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 240)
  c.strokeStyle = '#dcdcdf'; c.beginPath(); c.moveTo(40, 214); c.lineTo(680, 214); c.stroke()
  c.strokeStyle = '#c9ccd4'; c.lineWidth = 3; c.strokeRect(90, 60, 16, 154); c.strokeRect(120, 60, 16, 154); c.lineWidth = 1
  c.fillRect(82, 50, 62, 10); c.fillRect(82, 214, 62, 8)
  const rub = Math.sin(t * 4) * 14
  c.fillStyle = '#2a2b30'; c.beginPath(); c.arc(300, 84, 24, 0, 7); c.fill()
  c.beginPath(); c.moveTo(274, 112); c.quadraticCurveTo(300, 104, 326, 112); c.lineTo(334, 214); c.lineTo(266, 214); c.closePath(); c.fill()
  c.fillStyle = '#b96e35'; rr(c, 352 + rub, 168, 28, 18, 6); c.fill()
  c.fillStyle = '#8d8d93'; rr(c, 330, 186, 80, 11, 3); c.fill()
  for (let i = 0; i < 5; i++) {
    const fx = 460 + (i % 3) * 24, fy = 200 + Math.floor(i / 3) * 10
    const f2 = EASE(clamp((t - 0.3 - i * 0.06) % 1.6, 0, 0.4) * 2.5)
    c.strokeStyle = '#7d8a5e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(fx, fy - f2 * 16); c.lineTo(fx + 4, fy - 7 - f2 * 16); c.stroke(); c.lineWidth = 1
  }
  c.strokeStyle = '#9a9ba1'; c.beginPath(); c.moveTo(560, 54); c.lineTo(560, 100); c.stroke()
  c.save(); c.translate(560, 100); c.rotate(Math.sin(t * 1.2) * 0.18); c.strokeStyle = '#3056d3'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 42); c.stroke(); c.restore()
  c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'; c.textAlign = 'center'
  c.fillText('琥珀与毛布', 366, 208); c.fillText('验电器', 560, 160)
}

export function scene2(t: number, c: CanvasRenderingContext2D) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 240)
  c.strokeStyle = '#dcdcdf'; c.beginPath(); c.moveTo(40, 214); c.lineTo(680, 214); c.stroke()
  const sw = EASE(clamp(Math.sin(t * 1.5) * 0.5 + 0.5, 0, 1))
  ;([[300, -1], [460, 1]] as Array<[number, number]>).forEach(([hx, s], i) => {
    c.strokeStyle = '#9a9ba1'; c.beginPath(); c.moveTo(hx, 36); c.lineTo(hx, 96); c.stroke()
    const bx = hx + s * sw * 34
    c.beginPath(); c.moveTo(hx, 96); c.lineTo(bx, 130); c.stroke()
    c.fillStyle = i ? '#c9853a' : '#b96e35'; c.beginPath(); c.arc(bx, 137, 11, 0, 7); c.fill()
  })
  c.fillStyle = '#7fb3e0'; rr(c, 260, 176, 88, 11, 5); c.fill()
  c.fillStyle = '#c96a3a'; rr(c, 390, 176, 88, 11, 5); c.fill()
  c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'; c.textAlign = 'center'
  c.fillText('玻璃电：互斥', 304, 204); c.fillText('树脂电：相吸', 434, 204)
}

export function scene3(t: number, c: CanvasRenderingContext2D) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 240)
  c.strokeStyle = '#8d8d93'; c.lineWidth = 4
  c.beginPath(); c.arc(360, 120, 90, Math.PI * 1.15, Math.PI * 1.85); c.stroke()
  c.beginPath(); c.moveTo(245, 80); c.lineTo(245, 148); c.moveTo(475, 80); c.lineTo(475, 148); c.stroke(); c.lineWidth = 1
  c.strokeStyle = '#9a9ba1'; c.beginPath(); c.moveTo(360, 36); c.lineTo(360, 110); c.stroke()
  c.fillStyle = '#d8c49a'; c.beginPath(); c.arc(360, 120, 10, 0, 7); c.fill()
  const rx = EASE(clamp(t / 0.35, 0, 1)) * 24
  c.fillStyle = '#2c2e33'; rr(c, 160 - rx, 96, 52, 11, 5); c.fill()
  if (t > 0.6 && Math.sin(t * 22) > 0) { c.fillStyle = 'rgba(48,86,211,.65)'; c.beginPath(); c.arc(245, 120, 2.4, 0, 7); c.fill() }
  c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'; c.textAlign = 'center'
  c.fillText('带电棒充电', 190, 150); c.fillText('软木球：纹丝不动', 360, 160)
}

export function scene4(t: number, c: CanvasRenderingContext2D) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 240)
  for (let i = 0; i < 4; i++) {
    const x = 140 + i * 130
    c.fillStyle = '#2a2b30'; c.beginPath(); c.arc(x, 92, 18, 0, 7); c.fill()
    c.beginPath(); c.moveTo(x - 22, 116); c.lineTo(x + 22, 116); c.lineTo(x + 16, 200); c.lineTo(x - 16, 200); c.closePath(); c.fill()
    const bob = Math.sin(t * 2 + i) * 4
    c.fillStyle = '#fffdf6'; rr(c, x + 12, 92 + bob, 38, 24, 3); c.fill()
    c.strokeStyle = '#c9c9cd'; c.strokeRect(x + 12, 92 + bob, 38, 24)
  }
  c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'; c.textAlign = 'center'
  c.fillText('科学院的争论：书信往来三十年', 360, 228)
}

export function scene5(t: number, c: CanvasRenderingContext2D) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#1c2027'; c.fillRect(0, 0, 720, 240)
  const cx = 360, cy = 126
  c.strokeStyle = '#4a5062'; c.beginPath(); c.moveTo(cx, 20); c.lineTo(cx, cy); c.stroke()
  c.fillStyle = '#3a4050'; rr(c, cx - 70, 12, 140, 10, 4); c.fill()
  c.strokeStyle = '#3f4557'; c.beginPath(); c.arc(cx, cy, 88, 0, 7); c.stroke()
  const ang = (0.35 + 0.05 * Math.sin(t * 3)) * Math.PI / 6
  c.save(); c.translate(cx, cy); c.rotate(ang)
  c.fillStyle = '#e8eaf0'; rr(c, -100, -3, 200, 7, 3); c.fill()
  c.fillStyle = '#c9853a'; c.beginPath(); c.arc(100, 0, 12, 0, 7); c.fill(); c.beginPath(); c.arc(-100, 0, 12, 0, 7); c.fill(); c.restore()
  const cxp = cx + 100 + 12 + 14 + 34
  c.fillStyle = '#c9853a'; c.beginPath(); c.arc(cxp, cy, 10, 0, 7); c.fill()
  if (Math.sin(t * 20) > 0) {
    c.fillStyle = '#e8d48b'; c.beginPath()
    c.arc((cx + 100 * Math.cos(ang) + cxp) / 2, (cy + 100 * Math.sin(ang)) / 2, 2.2, 0, 7); c.fill()
  }
  c.fillStyle = '#9aa0ae'; c.font = '11px sans-serif'; c.textAlign = 'center'; c.fillText('库仑扭秤', cx, 220)
}

export const SCENES = [scene1, scene2, scene3, scene4, scene5]

/* ── 扭秤（有状态） ───────────────────────────────── */
export interface TorState { q1: number; q2: number; r: number; angle: number }
export function torForce(s: TorState) { return s.q1 === 0 ? 0 : (s.q1 * s.q2 * 100) / (s.r * s.r) }

export function drawTor(c: CanvasRenderingContext2D, s: TorState) {
  c.clearRect(0, 0, 720, 340); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 340)
  const cx = 300, cy = 190
  c.strokeStyle = '#b8b8bc'; c.beginPath(); c.moveTo(cx, 26); c.lineTo(cx, cy); c.stroke()
  c.fillStyle = '#d9d9dc'; rr(c, cx - 70, 14, 140, 12, 4); c.fill()
  c.strokeStyle = '#d0d0d4'; c.beginPath(); c.arc(cx, cy, 128, 0, 7); c.stroke()
  for (let a = 0; a < 360; a += 15) {
    const rad = (a * Math.PI) / 180
    c.beginPath(); c.moveTo(cx + Math.cos(rad) * 120, cy + Math.sin(rad) * 120)
    c.lineTo(cx + Math.cos(rad) * 128, cy + Math.sin(rad) * 128); c.stroke()
  }
  const target = s.q1 === 0 ? 0 : clamp(torForce(s) * 4, 0, 26) * Math.PI / 180
  s.angle += (target - s.angle) * 0.15
  c.save(); c.translate(cx, cy); c.rotate(s.angle)
  c.fillStyle = '#2c2e33'; rr(c, -150, -5, 300, 10, 5); c.fill()
  c.fillStyle = '#b96e35'; c.beginPath(); c.arc(-150, 0, 17, 0, 7); c.fill()
  c.beginPath(); c.arc(150, 0, 17, 0, 7); c.fill()
  c.fillStyle = '#5c4a33'; c.font = '11px sans-serif'; c.textAlign = 'center'; c.fillText('B', 150, 4)
  c.restore()
  const cxp = cx + 150 + 17 + 18 + s.r * 2.6
  c.fillStyle = '#8d8d93'; rr(c, cxp, 182, 26, 16, 3); c.fill()
  c.fillStyle = s.q2 > 0 ? '#c9853a' : '#a9a9ad'; c.beginPath(); c.arc(cxp + 4, cy, 15, 0, 7); c.fill()
  c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.fillText('C', cxp + 4, cy + 4)
  if (s.q1 > 0 && s.q2 > 0) {
    const fx = cx + 150 * Math.cos(s.angle), fy = cy + 150 * Math.sin(s.angle)
    c.fillStyle = 'rgba(48,86,211,.5)'
    for (let i = 0; i < 5; i++) { const a = Math.random() * 7; c.beginPath(); c.arc((fx + cxp + 4) / 2 + Math.cos(a) * 8, (fy + cy) / 2 + Math.sin(a) * 8, 1.5, 0, 7); c.fill() }
  }
  c.fillStyle = '#8b8b90'; c.font = '12px sans-serif'; c.textAlign = 'center'
  c.fillText('带刻度圆盘 · 悬丝 · 金属针与双球 · 带电球 C', 360, 325)
}

/* ── 归纳一：F-r 与 F-1/r² 两张图 ────────────────── */
export interface Rec { r: number; q: number; F: number }
export function drawGraph(c: CanvasRenderingContext2D, records: Rec[]) {
  c.clearRect(0, 0, 720, 320)
  c.fillStyle = '#fcfcfc'; c.fillRect(0, 0, 720, 320)
  if (records.length < 2) {
    c.fillStyle = '#8b8b90'; c.font = '14px sans-serif'; c.textAlign = 'center'
    c.fillText('数据还不够——回到上一页，至少记录 2 组不同距离的数据（建议 4 组以上）', 360, 160)
    return
  }
  // 左图横轴用 r，右图横轴用 1/r²——两张图必须真的不同，否则"曲线 vs 直线"就讲不通
  const pts = records.map((rc) => ({ r: rc.r, inv: (1 / (rc.r * rc.r)) * 1e4, y: rc.F }))
  const maxR = Math.max(...pts.map((p) => p.r), 1)
  const maxInv = Math.max(...pts.map((p) => p.inv), 1)
  const maxY = Math.max(...pts.map((p) => p.y), 1)
  const frame = (x0: number, y0: number, w: number, h: number, title: string) => {
    c.strokeStyle = '#e0e0e2'; c.strokeRect(x0, y0, w, h)
    c.fillStyle = '#8b8b90'; c.font = '12px sans-serif'; c.textAlign = 'center'
    c.fillText(title, x0 + w / 2, y0 - 8)
    c.beginPath(); c.moveTo(x0, y0 + h); c.lineTo(x0 + w, y0 + h); c.moveTo(x0, y0 + h); c.lineTo(x0, y0)
    c.strokeStyle = '#b8b8bc'; c.stroke()
  }
  frame(60, 60, 260, 200, 'F — r'); frame(420, 60, 240, 200, 'F — 1/r²')
  pts.forEach((p) => {
    c.fillStyle = '#3056d3'; c.beginPath(); c.arc(60 + (p.r / maxR) * 240, 260 - (p.y / maxY) * 180, 4.5, 0, 7); c.fill()
    c.fillStyle = '#e07b39'; c.beginPath(); c.arc(420 + (p.inv / maxInv) * 220, 260 - (p.y / maxY) * 180, 4.5, 0, 7); c.fill()
  })
  c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'
  c.fillText('r →', 300, 272); c.fillText('1/r² →', 646, 272)
}

/* ── 归纳二：双球电量 ─────────────────────────────── */
export function drawQ(c: CanvasRenderingContext2D, q1: number, q2: number) {
  c.clearRect(0, 0, 720, 240); c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 240)
  const sep = 240 - q1 * 6, x1c = 300, x2c = x1c + sep + 40
  c.strokeStyle = '#b8b8bc'; c.beginPath(); c.moveTo(120, 120); c.lineTo(x1c, 120); c.stroke()
  c.fillStyle = '#2c2e33'; c.beginPath(); c.arc(x1c, 120, 10 + q1 * 1.4, 0, 7); c.fill()
  c.fillStyle = '#c9853a'; c.beginPath(); c.arc(x2c, 120, 10 + q2 * 1.4, 0, 7); c.fill()
  c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.textAlign = 'center'
  c.fillText('q₁', x1c, 124); c.fillText('q₂', x2c, 124)
  for (let i = 0; i < (q1 * q2) / 4; i++) {
    const a = Math.random() * 7
    c.fillStyle = 'rgba(48,86,211,.5)'; c.beginPath()
    c.arc((x1c + x2c) / 2 + Math.cos(a) * 14 * Math.random(), 120 + Math.sin(a) * 10 * Math.random(), 1.6, 0, 7)
    c.fill()
  }
}

/* ── 剧场三幕 ─────────────────────────────────────── */
export interface ThScene {
  name: string; meta: string; dur: number; bg: string; dark: boolean
  lines: Array<[number, string]>
  draw: (c: CanvasRenderingContext2D, t: number) => void
}

export const TH_SCENES: ThScene[] = [
  {
    name: '富兰克林 → 普里斯特利', meta: '1755 · 1767', dur: 15, bg: '#f6f6f7', dark: false,
    lines: [
      [0, '1755 年，富兰克林发现一件怪事：带电的金属杯里，悬着的软木球毫无反应。'],
      [4.5, '球明明碰到了杯壁，却感受不到任何电的作用力。'],
      [9.5, '1767 年，普里斯特利由此大胆猜想：电的力和引力一样，遵循平方反比。'],
    ],
    draw(c, t) {
      c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 300)
      c.strokeStyle = '#8d8d93'; c.lineWidth = 5
      c.beginPath(); c.arc(360, 150, 110, Math.PI * 1.15, Math.PI * 1.85); c.stroke()
      c.beginPath(); c.moveTo(215, 105); c.lineTo(215, 190); c.moveTo(505, 105); c.lineTo(505, 190); c.stroke(); c.lineWidth = 1
      c.strokeStyle = '#9a9ba1'; c.beginPath(); c.moveTo(360, 60); c.lineTo(360, 150); c.stroke()
      c.fillStyle = '#d8c49a'; c.beginPath(); c.arc(360, 162, 11, 0, 7); c.fill()
      const rx = EASE(clamp(t / 0.3, 0, 1)) * 30
      c.fillStyle = '#2c2e33'; rr(c, 140 - rx, 120, 60, 12, 5); c.fill()
      if (t > 0.55 && Math.sin(t * 30) > 0) { c.fillStyle = 'rgba(48,86,211,.6)'; c.beginPath(); c.arc(215, 150, 2.5, 0, 7); c.fill() }
      c.fillStyle = '#8b8b90'; c.font = '12px sans-serif'; c.textAlign = 'center'
      c.fillText('金属杯', 360, 240); c.fillText('软木球：静止不动', 360, 205)
    },
  },
  {
    name: '卡文迪许 · 罗比逊', meta: '1769 · 1772', dur: 14, bg: '#f6f6f7', dark: false,
    lines: [
      [0, '这不是只有一次机会的发现。1769 年，罗比逊测出 1/r 的 2.06 次方——很近了，但发表得太晚。'],
      [4.5, '1772 年，卡文迪许用同心球实验测到偏差不足 1%——然后把论文锁进抽屉，终生不发表。'],
      [9.5, '平方反比"几乎"被发现了多少次？又"差点"被错过多少次？定律的诞生，一半靠实验，一半靠发表。'],
    ],
    draw(c) {
      c.fillStyle = '#f6f6f7'; c.fillRect(0, 0, 720, 300)
      c.strokeStyle = '#8d8d93'; c.lineWidth = 4; c.beginPath(); c.arc(360, 160, 95, 0, 7); c.stroke(); c.lineWidth = 1
      c.strokeStyle = '#d0d0d4'; c.beginPath(); c.moveTo(360, 20); c.lineTo(360, 90); c.stroke()
      c.fillStyle = '#b96e35'; c.beginPath(); c.arc(360, 120, 14, 0, 7); c.fill()
      c.fillStyle = '#8b8b90'; c.font = '12px sans-serif'; c.textAlign = 'center'
      c.fillText('大球壳', 360, 280); c.fillText('内球', 360, 155)
      c.strokeStyle = '#d0d0d4'; c.strokeRect(520, 90, 140, 60)
      c.fillStyle = '#3056d3'; c.font = '600 18px Georgia,serif'; c.fillText('1/r^2.06', 590, 118)
      c.fillStyle = '#b5473b'; c.font = '600 18px Georgia,serif'; c.fillText('< 1%', 590, 140)
      c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'; c.fillText('罗比逊 1769 · 卡文迪许 1772', 590, 158)
    },
  },
  {
    name: '库仑', meta: '1785 · 巴黎', dur: 16, bg: '#1c2027', dark: true,
    lines: [
      [0, '1785 年，巴黎。工程师库仑为他设计了精密的扭秤：细银丝下挂一根配平的针。'],
      [4.5, '带电球靠近时，针被推开，银丝扭转——转过多少度，力就是多少。'],
      [9.5, '他抢在漏电毁掉数据之前完成读数，并单独测出漏电速率加以扣除。'],
      [13, '同年，两篇论文呈报法国皇家科学院。电学的第一条定量定律诞生——这次，它被发表了。'],
    ],
    draw(c, t) {
      c.fillStyle = '#1c2027'; c.fillRect(0, 0, 720, 300)
      const cx = 360, cy = 170
      c.strokeStyle = '#4a5062'; c.beginPath(); c.moveTo(cx, 26); c.lineTo(cx, cy); c.stroke()
      c.fillStyle = '#3a4050'; rr(c, cx - 80, 14, 160, 12, 4); c.fill()
      c.strokeStyle = '#3f4557'; c.beginPath(); c.arc(cx, cy, 120, 0, 7); c.stroke()
      const ang = EASE(clamp(t / 0.5, 0, 1)) * 20 * Math.PI / 180 * (0.8 + 0.2 * Math.sin(t * 6))
      c.save(); c.translate(cx, cy); c.rotate(ang)
      c.fillStyle = '#e8eaf0'; rr(c, -140, -4, 280, 8, 4); c.fill()
      c.fillStyle = '#c9853a'; c.beginPath(); c.arc(140, 0, 15, 0, 7); c.fill()
      c.beginPath(); c.arc(-140, 0, 15, 0, 7); c.fill(); c.restore()
      const cxp = cx + 140 + 15 + 18 + 50
      c.fillStyle = '#c9853a'; c.beginPath(); c.arc(cxp, cy, 13, 0, 7); c.fill()
      if (t > 0.4 && Math.sin(t * 24) > 0) {
        c.fillStyle = '#e8d48b'; c.beginPath()
        c.arc((cx + 140 * Math.cos(ang) + cxp) / 2, (cy + 140 * Math.sin(ang)) / 2, 2.5, 0, 7); c.fill()
      }
      c.fillStyle = '#9aa0ae'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText('库仑扭秤', cx, 292)
    },
  },
]

export function avatar2(c: CanvasRenderingContext2D, i: number, x: number, y: number) {
  c.fillStyle = '#d9c4a5'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill()
  c.fillStyle = '#2a2b30'
  if (i === 0) { c.beginPath(); c.ellipse(x, y - 6, 12, 9, 0, Math.PI, 0); c.fill(); c.fillRect(x - 14, y - 9, 28, 4) }
  if (i === 1) { c.beginPath(); c.ellipse(x, y - 4, 13, 12, 0, Math.PI, 0); c.fill() }
  if (i === 2) { c.beginPath(); c.arc(x, y - 5, 13, Math.PI, 0); c.fill(); c.fillRect(x - 9, y - 8, 18, 3) }
}
