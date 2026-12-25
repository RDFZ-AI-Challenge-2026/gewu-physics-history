import type { SceneDef } from './StageCanvas'
import {
  arrow,
  ball,
  clamp,
  cool,
  dust,
  easeInOut,
  easeOut,
  fadeIn,
  glow,
  gold,
  grain,
  hairline,
  ivory,
  label,
  lerp,
  sceneBg,
  shadow,
  spark,
  vignette,
} from './kit'

/* ────────────────────────────────────────
 * 封面：旧木桌、两只悬丝铜球、远处一点火花
 * ──────────────────────────────────────── */
export const coverScene: SceneDef = {
  frame: { x: 800, y: 120, w: 600, h: 640 },
  draw(ctx, t) {
    const z = 1 + 0.02 * Math.sin(t * 0.25)
    ctx.save()
    ctx.translate(1020, 470)
    ctx.scale(z, z)
    ctx.translate(-1020, -470)

    sceneBg(ctx, 1040, 420)
    dust(ctx, t, 3, { x: 700, y: 120, w: 820, h: 620 })

    // 桌面
    const desk = ctx.createLinearGradient(0, 640, 0, 900)
    desk.addColorStop(0, 'rgba(46,34,22,0.0)')
    desk.addColorStop(0.3, 'rgba(42,31,20,0.72)')
    desk.addColorStop(1, 'rgba(11,8,5,0.95)')
    ctx.fillStyle = desk
    ctx.fillRect(0, 640, 1600, 260)
    hairline(ctx, 0, 706, 1600, 700, 0.14, 1)

    // 两球与丝线
    const pairs: [number, number, number, number][] = [
      [946, 60, 922, 512],
      [1146, 60, 1170, 512],
    ]
    pairs.forEach(([px, py, bx, by], i) => {
      ctx.strokeStyle = ivory(0.22)
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(px, py)
      ctx.lineTo(bx, by)
      ctx.stroke()
      shadow(ctx, bx, by + 30, 42, 12, 0.35)
      ball(ctx, bx, by, 19, true)
      glow(ctx, bx, by, 0.55 + 0.1 * Math.sin(t * 1.6 + i * 2))
    })

    // 桌角远处一点火花
    spark(ctx, 1378, 600, 20, 0.55 + 0.25 * Math.sin(t * 1.9), t, 2)
    spark(ctx, 1392, 618, 12, 0.35 + 0.2 * Math.sin(t * 2.4 + 1), t, 5)

    vignette(ctx, 1020, 450, 0.72)
    grain(ctx, 0.45)
    ctx.restore()
  },
}

/* ────────────────────────────────────────
 * 序①：左同号相斥，右异号相吸
 * ──────────────────────────────────────── */
export const introScene: SceneDef = {
  frame: { x: 720, y: 150, w: 720, h: 480 },
  draw(ctx, t, o) {
    sceneBg(ctx, 1030, 430)
    dust(ctx, t, 7, { x: 660, y: 120, w: 880, h: 620 })

    /* ── 左：同号相斥 ── */
    {
      const px1 = 852
      const px2 = 902
      const py = 176
      const L = 286
      const breath = 0.5 - 0.5 * Math.cos(t * 0.9) // 0..1
      const off = 18 + breath * 58
      const b1x = px1 - off
      const b1y = py + Math.sqrt(Math.max(0, L * L - off * off))
      const b2x = px2 + off
      const b2y = b1y
      ;[
        [px1, py, b1x, b1y],
        [px2, py, b2x, b2y],
      ].forEach(([ax, ay, bx, by], i) => {
        ctx.strokeStyle = ivory(0.26)
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(bx, by)
        ctx.stroke()
        ball(ctx, bx, by, 18, true)
        glow(ctx, bx, by, 0.62 + 0.12 * Math.sin(t * 1.8 + i))
        ctx.fillStyle = 'rgba(38,20,4,0.82)'
        ctx.font = '700 17px Georgia, serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('+', bx, by - 1)
      })
      // 相斥的短箭头
      const ay = b1y - 44
      arrow(ctx, b1x - 4, ay, b1x - 40, ay, { color: gold(0.55), width: 1.2, head: 6 })
      arrow(ctx, b2x + 4, ay, b2x + 40, ay, { color: gold(0.55), width: 1.2, head: 6 })
      if (o.labels) label(ctx, '同号 · 相斥', 877, 548, { align: 'center', alpha: 0.68, size: 13.5 })
    }

    /* ── 右：异号相吸 ── */
    {
      const px1 = 1198
      const px2 = 1282
      const py = 176
      const L = 286
      const cyc = (t + 2.2) % 7
      // 0..3.0 靠近；3.0..4.4 吸住；4.4..7 分开复位
      let off: number
      let attached = false
      if (cyc < 3.0) off = lerp(78, 18, easeInOut(cyc / 3.0))
      else if (cyc < 4.4) {
        off = 17
        attached = true
      } else off = lerp(18, 78, easeInOut((cyc - 4.4) / 2.6))
      const b1x = px1 + (138 - px1) + (px1 - 1240) * 0 // 保持挂点连线
      void b1x
      const leftX = px1 - off * 0.55
      const rightX = px2 + off * 0.55
      const by = py + Math.sqrt(Math.max(0, L * L - off * off * 0.36))
      ;[
        [px1, py, leftX, by],
        [px2, py, rightX, by],
      ].forEach(([ax, ay, bx, b2y], i) => {
        ctx.strokeStyle = ivory(0.26)
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(bx, b2y)
        ctx.stroke()
        ball(ctx, bx, b2y, 18, true)
        glow(ctx, bx, b2y, attached ? 0.85 : 0.62 + 0.12 * Math.sin(t * 1.8 + i))
        ctx.fillStyle = 'rgba(38,20,4,0.82)'
        ctx.font = '700 17px Georgia, serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(i === 0 ? '+' : '−', bx, b2y - 1)
      })
      // 吸住时的一点火花
      if (attached) {
        const fl = 1 - Math.abs(cyc - 3.15) / 0.6
        if (fl > 0) spark(ctx, (leftX + rightX) / 2, by, 16, 0.8 * clamp(fl), t, 4)
      }
      if (o.labels) label(ctx, '异号 · 相吸', 1240, 548, { align: 'center', alpha: 0.68, size: 13.5 })
    }

    // 中间一道极细的分隔
    hairline(ctx, 1052, 190, 1052, 560, 0.14, 1)

    vignette(ctx, 1020, 440, 0.6)
    grain(ctx, 0.45)
    fadeIn(ctx, t)
  },
}

/* ────────────────────────────────────────
 * 序③：牛顿的万有引力（椭圆轨道）
 * ──────────────────────────────────────── */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453
  const y = Math.sin(i * 78.233 + 3.1) * 43758.5453
  return { x: (x - Math.floor(x)) * 1200 + 620, y: (y - Math.floor(y)) * 620 + 100, a: 0.1 + ((i * 37) % 40) / 160 }
})

export const newtonScene: SceneDef = {
  frame: { x: 760, y: 160, w: 600, h: 560 },
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 450)
    STARS.forEach((s) => {
      ctx.fillStyle = `rgba(220,230,246,${s.a})`
      ctx.fillRect(s.x, s.y, 1.4, 1.4)
    })
    dust(ctx, t, 11, { x: 720, y: 140, w: 760, h: 640 })

    const cx = 1010
    const cy = 462
    const rx = 236
    const ry = 146

    // 轨道
    ctx.beginPath()
    ctx.ellipse(cx, cy, rx, ry, -0.12, 0, Math.PI * 2)
    ctx.strokeStyle = gold(0.2)
    ctx.lineWidth = 1.1
    ctx.stroke()

    // 太阳
    glow(ctx, cx, cy, 1, 110, [255, 214, 150])
    const sg = ctx.createRadialGradient(cx - 8, cy - 8, 2, cx, cy, 30)
    sg.addColorStop(0, '#fff6dc')
    sg.addColorStop(0.5, '#f4cd7e')
    sg.addColorStop(1, '#b9791f')
    ctx.fillStyle = sg
    ctx.beginPath()
    ctx.arc(cx, cy, 29, 0, Math.PI * 2)
    ctx.fill()

    // 行星
    const a = t * 0.3 - 0.7
    const px = cx + Math.cos(a) * rx * Math.cos(-0.12) - Math.sin(a) * ry * Math.sin(-0.12)
    const py = cy + Math.cos(a) * rx * Math.sin(-0.12) + Math.sin(a) * ry * Math.cos(-0.12)

    // 引力线
    const dx = cx - px
    const dy = cy - py
    const dist = Math.hypot(dx, dy)
    const ux = dx / dist
    const uy = dy / dist
    const len = 90 + 26 * Math.sin(t * 1.2)
    arrow(ctx, px + ux * 14, py + uy * 14, px + ux * len, py + uy * len, { color: gold(0.55), width: 1.3, head: 7 })
    hairline(ctx, px + ux * len + 10, py + uy * len + 10, cx - ux * 34, cy - uy * 34, 0.14, 1)

    ball(ctx, px, py, 9.5, false)
    glow(ctx, px, py, 0.8, 32)

    if (o.labels) {
      label(ctx, '太阳', cx - 42, cy + 42, { align: 'right', alpha: 0.5, size: 12.5 })
      label(ctx, 'F ∝ 1 / r²', px + 26, py - 34, { alpha: 0.66, size: 13.5 })
    }

    vignette(ctx, 1010, 450, 0.66)
    grain(ctx, 0.45)
    fadeIn(ctx, t)
  },
}

/* ────────────────────────────────────────
 * 案头（爱皮努斯 / 论文背后 的占位画面；有豆包图时盖掉）
 * ──────────────────────────────────────── */
function studyScene(variant: 'book' | 'paper'): SceneDef {
  return {
    frame: { x: 800, y: 160, w: 600, h: 600 },
    draw(ctx, t) {
      sceneBg(ctx, 1020, 470)
      dust(ctx, t, 5, { x: 760, y: 120, w: 700, h: 640 })

      // 桌面
      const desk = ctx.createLinearGradient(0, 520, 0, 900)
      desk.addColorStop(0, 'rgba(44,32,20,0)')
      desk.addColorStop(0.3, 'rgba(38,27,16,0.8)')
      desk.addColorStop(1, 'rgba(10,7,4,0.95)')
      ctx.fillStyle = desk
      ctx.fillRect(0, 520, 1600, 380)
      hairline(ctx, 0, 604, 1600, 598, 0.14, 1)

      // 烛
      const fx = 1360
      const fy = 560
      const flick = 0.85 + 0.15 * Math.sin(t * 9.1) + 0.05 * Math.sin(t * 15.7)
      glow(ctx, fx, fy - 34, 1.1 * flick, 190, [255, 206, 140])
      ctx.fillStyle = '#d9c9a4'
      ctx.fillRect(fx - 9, fy - 30, 18, 86)
      ctx.fillStyle = 'rgba(60,40,16,0.35)'
      ctx.fillRect(fx - 9, fy + 48, 18, 8)
      // 火焰
      ctx.save()
      ctx.translate(fx, fy - 32)
      ctx.scale(1, flick)
      const fg = ctx.createRadialGradient(0, -16, 1, 0, -6, 22)
      fg.addColorStop(0, 'rgba(255,250,232,0.98)')
      fg.addColorStop(0.4, 'rgba(255,206,110,0.9)')
      fg.addColorStop(1, 'rgba(255,150,40,0)')
      ctx.fillStyle = fg
      ctx.beginPath()
      ctx.ellipse(0, -14, 12, 26, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // 桌上物件
      if (variant === 'book') {
        // 摊开的旧书
        const bx = 860
        const by = 660
        ctx.save()
        ctx.translate(bx, by)
        ctx.rotate(-0.03)
        // 两页
        const pageL = ctx.createLinearGradient(0, -60, 0, 60)
        pageL.addColorStop(0, 'rgba(228,214,186,0.84)')
        pageL.addColorStop(1, 'rgba(160,142,110,0.72)')
        ctx.fillStyle = pageL
        ctx.beginPath()
        ctx.moveTo(0, -46)
        ctx.quadraticCurveTo(-86, -66, -176, -44)
        ctx.lineTo(-170, 44)
        ctx.quadraticCurveTo(-82, 26, 0, 46)
        ctx.closePath()
        ctx.fill()
        ctx.beginPath()
        ctx.moveTo(0, -46)
        ctx.quadraticCurveTo(86, -66, 176, -44)
        ctx.lineTo(170, 44)
        ctx.quadraticCurveTo(82, 26, 0, 46)
        ctx.closePath()
        ctx.fill()
        // 中缝
        hairline(ctx, 0, -46, 0, 46, 0.35, 1.4)
        // 行迹（不出字）
        ctx.strokeStyle = 'rgba(50,38,22,0.26)'
        ctx.lineWidth = 1.2
        for (let i = 0; i < 7; i++) {
          const yy = -30 + i * 11
          ctx.beginPath()
          ctx.moveTo(-150, yy + 2)
          ctx.lineTo(-22, yy - 2)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(22, yy - 2)
          ctx.lineTo(150, yy + 2)
          ctx.stroke()
        }
        ctx.restore()
        // 书旁两只小球，细箭头相连
        const ax = 1086
        const ay = 706
        ball(ctx, ax, ay, 11, true)
        ball(ctx, ax + 96, ay, 11, true)
        arrow(ctx, ax + 14, ay, ax + 44, ay, { color: gold(0.6), width: 1.2, head: 6 })
        arrow(ctx, ax + 82, ay, ax + 52, ay, { color: gold(0.6), width: 1.2, head: 6 })
      } else {
        // 稿纸与鹅毛笔
        ctx.save()
        ctx.translate(1020, 668)
        ctx.rotate(-0.045)
        const paper = ctx.createLinearGradient(0, -80, 0, 80)
        paper.addColorStop(0, 'rgba(226,212,184,0.86)')
        paper.addColorStop(1, 'rgba(158,140,108,0.72)')
        ctx.fillStyle = paper
        ctx.beginPath()
        ctx.moveTo(-150, -78)
        ctx.lineTo(160, -84)
        ctx.lineTo(150, 76)
        ctx.lineTo(-142, 84)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = 'rgba(46,34,20,0.3)'
        ctx.lineWidth = 1.1
        for (let i = 0; i < 8; i++) {
          const yy = -58 + i * 16
          ctx.beginPath()
          ctx.moveTo(-118, yy)
          ctx.lineTo(i % 3 === 2 ? 40 : 118, yy - 2)
          ctx.stroke()
        }
        // 半张几何草图：两球与弧
        ctx.strokeStyle = 'rgba(46,34,20,0.38)'
        ctx.beginPath()
        ctx.arc(96, 44, 26, Math.PI * 0.9, Math.PI * 1.9)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(96, 44, 8, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
        // 鹅毛笔
        ctx.save()
        ctx.translate(1250, 560)
        ctx.rotate(0.62)
        ctx.strokeStyle = 'rgba(226,214,190,0.72)'
        ctx.lineWidth = 2.4
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, -128)
        ctx.stroke()
        ctx.fillStyle = 'rgba(190,176,150,0.5)'
        ctx.beginPath()
        ctx.moveTo(0, -128)
        ctx.quadraticCurveTo(26, -150, 8, -96)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      if (variant === 'book') {
        // 远处两球之间一点电火花
        spark(ctx, 1320, 620, 13, 0.4 + 0.22 * Math.sin(t * 2.2), t, 6)
      }

      vignette(ctx, 1020, 470, 0.7)
      grain(ctx, 0.5)
      fadeIn(ctx, t)
    },
  }
}

export const bookScene: SceneDef = studyScene('book')
export const paperScene: SceneDef = studyScene('paper')

/* ────────────────────────────────────────
 * 伯努利：黄铜模子（刻 1/r² 曲槽）落到一簇火花上方
 * ──────────────────────────────────────── */
export const mouldScene: SceneDef = {
  frame: { x: 820, y: 140, w: 580, h: 580 },
  duration: 7.5,
  draw(ctx, t, o) {
    sceneBg(ctx, 1020, 450)
    dust(ctx, t, 13, { x: 760, y: 140, w: 640, h: 620 })
    fadeIn(ctx, t)

    const drop = easeOut(clamp((t - 0.4) / 1.5))
    const bob = Math.sin(t * 1.6) * 4 * clamp((t - 1.8) / 0.8)
    const py = lerp(150, 392, drop) + bob

    // 火花簇
    const sa = 0.55 + 0.2 * Math.sin(t * 2.4)
    glow(ctx, 1010, 640, 0.7 * clamp((t - 0.4) / 1), 120, [255, 214, 150])
    spark(ctx, 1002, 640, 30, sa, t, 2)
    spark(ctx, 1040, 668, 20, sa * 0.8, t, 5)
    spark(ctx, 962, 672, 16, sa * 0.7, t, 8)

    // 黄铜模子
    const pw = 330
    const ph = 150
    const px = 1010 - pw / 2
    ctx.save()
    // 投影
    shadow(ctx, 1010, py + ph + 60, 200, 40, 0.35 * drop)
    // 板身
    const pg = ctx.createLinearGradient(0, py, 0, py + ph)
    pg.addColorStop(0, '#d9b46a')
    pg.addColorStop(0.28, '#a5823e')
    pg.addColorStop(0.62, '#6d5323')
    pg.addColorStop(1, '#3a2a10')
    ctx.fillStyle = pg
    ctx.beginPath()
    ctx.roundRect(px, py, pw, ph, 18)
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,236,190,0.5)'
    ctx.lineWidth = 1.4
    ctx.stroke()
    // 内框线
    ctx.strokeStyle = 'rgba(60,40,12,0.45)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.roundRect(px + 12, py + 12, pw - 24, ph - 24, 12)
    ctx.stroke()

    // 1/r² 曲槽
    ctx.save()
    ctx.beginPath()
    ctx.rect(px + 16, py + 16, pw - 32, ph - 32)
    ctx.clip()
    ctx.strokeStyle = 'rgba(24,14,4,0.72)'
    ctx.lineWidth = 9
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (let i = 0; i <= 40; i++) {
      const u = i / 40
      const x = px + 40 + u * (pw - 80)
      const y = py + 34 + 84 * (1 / (1 + u * 3.2))
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255,236,190,0.28)'
    ctx.lineWidth = 1.4
    ctx.beginPath()
    for (let i = 0; i <= 40; i++) {
      const u = i / 40
      const x = px + 40 + u * (pw - 80)
      const y = py + 30 + 84 * (1 / (1 + u * 3.2))
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
    ctx.restore()

    // 板上的刻字
    ctx.font = 'italic 22px "Baskerville","Georgia",serif'
    ctx.textAlign = 'left'
    ctx.fillStyle = 'rgba(38,24,6,0.66)'
    ctx.fillText('1 / r²', px + 22, py + ph - 22)
    ctx.restore()

    if (o.labels) {
      label(ctx, '万有引力的模子', 1010, 306, { align: 'center', alpha: 0.62, size: 13 })
      hairline(ctx, 1010, 316, 1010, py - 4, 0.3)
      label(ctx, '电的力', 1062, 760, { align: 'left', alpha: 0.62, size: 13 })
      hairline(ctx, 1052, 754, 1030, 698, 0.3)
    }

    vignette(ctx, 1010, 450, 0.66)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 富兰克林：空罐实验（带电银罐、丝线吊小木球探入再提出）
 * ──────────────────────────────────────── */
export const canScene: SceneDef = {
  frame: { x: 840, y: 140, w: 520, h: 640 },
  duration: 9.2,
  draw(ctx, t, o) {
    sceneBg(ctx, 990, 460)
    dust(ctx, t, 19, { x: 760, y: 120, w: 620, h: 640 })
    fadeIn(ctx, t)

    const cx = 990
    // 时间线
    const down = easeInOut(clamp((t - 0.9) / 1.5))
    const up = easeInOut(clamp((t - 3.0) / 1.5))
    const ballY = lerp(342, 540, down) - 150 * up
    const charged = clamp((t - 0.3) / 1.2)
    const rimA = 0.5 + 0.2 * Math.sin(t * 2.1)

    // 底座
    shadow(ctx, cx, 760, 170, 34, 0.5)
    const bd = ctx.createLinearGradient(0, 720, 0, 770)
    bd.addColorStop(0, '#4a3a24')
    bd.addColorStop(1, '#17110a')
    ctx.fillStyle = bd
    ctx.beginPath()
    ctx.ellipse(cx, 738, 150, 30, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(cx - 150, 726, 300, 12)
    ctx.beginPath()
    ctx.ellipse(cx, 726, 150, 30, 0, 0, Math.PI * 2)
    ctx.fillStyle = '#3d2f1c'
    ctx.fill()
    ctx.strokeStyle = gold(0.22)
    ctx.lineWidth = 1
    ctx.stroke()

    // 绝缘立柱（玻璃）
    const post = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0)
    post.addColorStop(0, 'rgba(150,180,214,0.16)')
    post.addColorStop(0.45, 'rgba(214,232,250,0.34)')
    post.addColorStop(1, 'rgba(140,170,204,0.14)')
    ctx.fillStyle = post
    ctx.fillRect(cx - 22, 600, 44, 132)
    ctx.fillStyle = 'rgba(20,30,44,0.8)'
    ctx.beginPath()
    ctx.ellipse(cx, 604, 26, 7, 0, 0, Math.PI * 2)
    ctx.fill()

    // 银罐（无盖，开口朝上）
    const top = 404
    const bot = 604
    const rx = 106
    const body = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0)
    body.addColorStop(0, '#3d434c')
    body.addColorStop(0.16, '#9aa3ae')
    body.addColorStop(0.34, '#eef2f6')
    body.addColorStop(0.5, '#b7c0ca')
    body.addColorStop(0.68, '#8b949f')
    body.addColorStop(0.86, '#5a626c')
    body.addColorStop(1, '#2b3038')
    ctx.fillStyle = body
    ctx.beginPath()
    ctx.moveTo(cx - rx, top)
    ctx.lineTo(cx - rx, bot)
    ctx.ellipse(cx, bot, rx, 26, 0, Math.PI, 0, true)
    ctx.lineTo(cx + rx, top)
    ctx.ellipse(cx, top, rx, 26, 0, 0, Math.PI, true)
    ctx.closePath()
    ctx.fill()
    // 口径与内壁
    const mouth = ctx.createLinearGradient(0, top - 26, 0, top + 46)
    mouth.addColorStop(0, 'rgba(18,24,32,0.92)')
    mouth.addColorStop(1, 'rgba(8,12,18,0.95)')
    ctx.fillStyle = mouth
    ctx.beginPath()
    ctx.ellipse(cx, top, rx, 26, 0, 0, Math.PI * 2)
    ctx.fill()
    // 口沿
    ctx.beginPath()
    ctx.ellipse(cx, top, rx, 26, 0, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(232,238,246,0.6)'
    ctx.lineWidth = 2.6
    ctx.stroke()

    // 带电：口沿细蓝光 + 小火花
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    ctx.beginPath()
    ctx.ellipse(cx, top, rx, 26, 0, 0, Math.PI * 2)
    ctx.strokeStyle = cool(0.3 * charged * (0.7 + 0.3 * Math.sin(t * 3)))
    ctx.lineWidth = 8
    ctx.stroke()
    ctx.restore()
    spark(ctx, cx - rx + 10, top - 4, 11, charged * rimA, t, 3)
    spark(ctx, cx + rx - 14, top + 2, 9, charged * rimA * 0.8, t, 7)

    // 提线与木球
    const handleY = 150
    const by = ballY
    ctx.strokeStyle = ivory(0.3)
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(cx, handleY)
    ctx.lineTo(cx, by - 12)
    ctx.stroke()
    // 提手上端的小横梁
    ctx.fillStyle = '#3a2d1c'
    ctx.fillRect(cx - 34, handleY - 8, 68, 6)
    ctx.strokeStyle = gold(0.22)
    ctx.lineWidth = 1
    ctx.strokeRect(cx - 34, handleY - 8, 68, 6)

    // 木球
    ctx.save()
    const wg = ctx.createRadialGradient(cx - 5, by - 5, 1, cx, by, 13)
    wg.addColorStop(0, '#f0d6a8')
    wg.addColorStop(0.6, '#b58c52')
    wg.addColorStop(1, '#5d4220')
    ctx.fillStyle = wg
    ctx.beginPath()
    ctx.arc(cx, by, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    if (o.labels) {
      // 标注
      const cl = clamp((t - 1.0) / 0.8)
      ctx.globalAlpha = cl
      label(ctx, '带电的银罐', cx + rx + 22, 430, { alpha: 0.66, size: 13 })
      hairline(ctx, cx + rx + 18, 436, cx + rx - 2, 444, 0.32)
      const bl = clamp((t - 4.6) / 0.7)
      ctx.globalAlpha = bl
      label(ctx, '取出的小木球', cx - 28, 322, { align: 'right', alpha: 0.66, size: 13 })
      hairline(ctx, cx - 24, 326, cx - 10, 338, 0.32)
      label(ctx, '不带电', cx - 28, 344, { align: 'right', alpha: 0.85, size: 13.5, color: gold(0.8) })
      ctx.globalAlpha = 1
      // 掠入时的一句小字
      const hl = clamp((t - 2.2) / 0.5) * (1 - clamp((t - 3.2) / 0.5))
      if (hl > 0.01) {
        ctx.globalAlpha = hl
        label(ctx, '碰一下罐底', cx + 30, 610, { alpha: 0.6, size: 12.5 })
        ctx.globalAlpha = 1
      }
    }

    vignette(ctx, 990, 460, 0.66)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 普利斯特利：罐里的小球 与 球壳里的点 P 被一根金线扣上
 * ──────────────────────────────────────── */
export const priestleyScene: SceneDef = {
  frame: { x: 720, y: 150, w: 700, h: 520 },
  duration: 8.0,
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 440)
    dust(ctx, t, 23, { x: 660, y: 140, w: 880, h: 600 })
    fadeIn(ctx, t)

    const by = 470
    const lx = 804
    const sx = 1150
    const R = 118

    // 左：小球（无电）
    ctx.strokeStyle = ivory(0.24)
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(lx, 250)
    ctx.lineTo(lx, by - 12)
    ctx.stroke()
    ctx.save()
    const wg = ctx.createRadialGradient(lx - 5, by - 5, 1, lx, by, 13)
    wg.addColorStop(0, '#f0d6a8')
    wg.addColorStop(0.6, '#b58c52')
    wg.addColorStop(1, '#5d4220')
    ctx.fillStyle = wg
    ctx.beginPath()
    ctx.arc(lx, by, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // 右：球壳剖面
    const shell = ctx.createRadialGradient(sx - 40, by - 50, 20, sx, by, R)
    shell.addColorStop(0, 'rgba(30,46,66,0.55)')
    shell.addColorStop(1, 'rgba(14,24,38,0.7)')
    ctx.fillStyle = shell
    ctx.beginPath()
    ctx.arc(sx, by, R, 0, Math.PI * 2)
    ctx.fill()

    // 壳壁
    ctx.save()
    ctx.beginPath()
    ctx.arc(sx, by, R, 0, Math.PI * 2)
    ctx.arc(sx, by, R - 15, 0, Math.PI * 2, true)
    ctx.fillStyle = 'rgba(196,206,218,0.34)'
    ctx.fill('evenodd')
    ctx.restore()
    ctx.beginPath()
    ctx.arc(sx, by, R, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(232,238,246,0.55)'
    ctx.lineWidth = 1.6
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(sx, by, R - 15, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(232,238,246,0.28)'
    ctx.lineWidth = 1
    ctx.stroke()

    // 壳内点 P，四周等长箭头（互相抵消）
    const arrows = clamp((t - 0.8) / 1.2)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2
      arrow(ctx, sx + Math.cos(a) * 12, by + Math.sin(a) * 12, sx + Math.cos(a) * (12 + 40 * arrows), by + Math.sin(a) * (12 + 40 * arrows), {
        color: gold(0.42 * arrows),
        width: 1.1,
        head: 5,
      })
    }
    ctx.fillStyle = '#f4e2b4'
    ctx.beginPath()
    ctx.arc(sx, by, 4, 0, Math.PI * 2)
    ctx.fill()

    // 金线扣上
    const link = easeInOut(clamp((t - 2.2) / 1.7))
    if (link > 0) {
      const ex = lerp(lx + 16, sx - 6, link)
      const lg = ctx.createLinearGradient(lx, 0, sx, 0)
      lg.addColorStop(0, 'rgba(240,216,160,0.25)')
      lg.addColorStop(0.5, 'rgba(252,236,184,0.95)')
      lg.addColorStop(1, 'rgba(240,216,160,0.25)')
      ctx.strokeStyle = lg
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.moveTo(lx + 16, by)
      ctx.lineTo(ex, by)
      ctx.stroke()

      const k = clamp((t - 3.2) / 0.5)
      if (k > 0) {
        const mx = (lx + sx) / 2
        const pulse = 1 + 0.25 * Math.sin(t * 3)
        ctx.save()
        ctx.translate(mx, by)
        ctx.rotate(Math.PI / 4)
        ctx.fillStyle = `rgba(252,236,184,${0.9 * k})`
        ctx.fillRect(-6 * pulse, -6 * pulse, 12 * pulse, 12 * pulse)
        ctx.restore()
        glow(ctx, mx, by, 0.8 * k, 40, [255, 226, 160])
      }
    }

    // 收尾：书页上的一团暖光
    const b = clamp((t - 5.2) / 1.4)
    if (b > 0) {
      glow(ctx, 1010, 700, 0.3 * b, 180, [255, 220, 160])
    }

    if (o.labels) {
      label(ctx, '银罐里的小球：不带电', lx, by + 50, { align: 'center', alpha: 0.72, size: 13.5 })
      label(ctx, '均匀球壳：内任一点受力抵消', sx, by - R - 32, { align: 'center', alpha: 0.72, size: 13.5 })
      label(ctx, '壳内一点 P', sx + 40, by + R + 36, { align: 'left', alpha: 0.66, size: 13 })
      hairline(ctx, sx + 36, by + R + 32, sx + 4, by + 14, 0.32)
      label(ctx, '各方向的力两两抵消', sx, by + R + 70, { align: 'center', alpha: 0.6, size: 12.5 })
    }

    vignette(ctx, 1010, 450, 0.64)
    grain(ctx, 0.45)
  },
}


/* ────────────────────────────────────────
 * 先看几件身边的小事：梳头 / 脱毛衣 / 气球吸纸 / 碰门把
 * ──────────────────────────────────────── */
export const dailyScene: SceneDef = {
  frame: { x: 40, y: 236, w: 1520, h: 390 },
  draw(ctx, t, o) {
    sceneBg(ctx, 800, 420)
    dust(ctx, t, 77, { x: 80, y: 180, w: 1440, h: 480 })
    const cy = 372
    const xs = [232, 608, 984, 1360]

    /* ① 梳头：头发被梳子拉得飘起来 */
    {
      const x = xs[0]
      ctx.save()
      ctx.translate(x - 8, cy - 58)
      ctx.rotate(-0.16)
      ctx.fillStyle = '#c9a15c'
      ctx.beginPath()
      ctx.roundRect(-58, -12, 116, 22, 5)
      ctx.fill()
      ctx.fillStyle = 'rgba(40,26,10,0.45)'
      for (let i = 0; i < 12; i++) {
        ctx.fillRect(-52 + i * 9.4, 8, 3, 24)
      }
      ctx.restore()
      for (let i = 0; i < 9; i++) {
        const hx = x - 44 + i * 10.5
        const sway = Math.sin(t * 1.6 + i * 0.7) * 3
        ctx.strokeStyle = `rgba(198,162,112,${0.82 - i * 0.03})`
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(hx, cy - 34)
        ctx.quadraticCurveTo(hx - 4 + sway, cy + 10, hx + 2 - sway, cy + 46 + (i % 3) * 6)
        ctx.stroke()
      }
      spark(ctx, x + 18, cy - 44, 9, 0.35 + 0.25 * Math.sin(t * 3 + 1), t, 3)
      spark(ctx, x - 16, cy - 52, 7, 0.3 + 0.2 * Math.sin(t * 2.6 + 2), t, 6)
      if (o.labels) label(ctx, '梳头，头发飘起来', x, cy + 146, { align: 'center', alpha: 0.74, size: 13.5 })
    }

    /* ② 脱毛衣：噼啪火花 */
    {
      const x = xs[1]
      ctx.save()
      ctx.translate(x, cy + 4)
      const sg = ctx.createLinearGradient(0, -60, 0, 70)
      sg.addColorStop(0, '#4a6a70')
      sg.addColorStop(1, '#223c46')
      ctx.fillStyle = sg
      ctx.beginPath()
      ctx.roundRect(-42, -50, 84, 104, 16)
      ctx.fill()
      ctx.save()
      ctx.translate(-46, -30)
      ctx.rotate(0.55)
      ctx.beginPath()
      ctx.roundRect(-20, 0, 26, 74, 10)
      ctx.fill()
      ctx.restore()
      ctx.save()
      ctx.translate(46, -30)
      ctx.rotate(-0.55)
      ctx.beginPath()
      ctx.roundRect(-6, 0, 26, 74, 10)
      ctx.fill()
      ctx.restore()
      ctx.fillStyle = 'rgba(8,16,24,0.78)'
      ctx.beginPath()
      ctx.ellipse(0, -48, 18, 7, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(210,230,236,0.12)'
      ctx.lineWidth = 1
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        ctx.moveTo(-34 + i * 13, -44)
        ctx.lineTo(-34 + i * 13, 48)
        ctx.stroke()
      }
      ctx.restore()
      for (let i = 0; i < 4; i++) {
        const k = (t * 1.7 + i * 0.9) % 2.4
        const a = 0.5 * Math.max(0, Math.sin((k / 2.4) * Math.PI))
        spark(ctx, x - 80 + i * 44, cy - 64 - (i % 2) * 16, 10 + (i % 3) * 3, a, t, i * 3 + 2)
      }
      if (o.labels) label(ctx, '脱毛衣，噼啪冒火花', x, cy + 146, { align: 'center', alpha: 0.74, size: 13.5 })
    }

    /* ③ 气球吸纸屑 */
    {
      const x = xs[2]
      const bx = x - 12
      const by = cy - 14 + Math.sin(t * 1.2) * 4
      const bg = ctx.createRadialGradient(bx - 16, by - 22, 4, bx, by, 58)
      bg.addColorStop(0, '#e79a83')
      bg.addColorStop(0.55, '#b4553f')
      bg.addColorStop(1, '#5c2418')
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.ellipse(bx, by, 44, 54, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,232,214,0.42)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.ellipse(bx - 12, by - 14, 16, 24, -0.5, Math.PI * 1.05, Math.PI * 1.55)
      ctx.stroke()
      ctx.fillStyle = '#7a2f20'
      ctx.beginPath()
      ctx.moveTo(bx - 6, by + 53)
      ctx.lineTo(bx + 6, by + 53)
      ctx.lineTo(bx, by + 64)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = 'rgba(214,182,118,0.4)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(bx, by + 64)
      ctx.quadraticCurveTo(bx + 12 + Math.sin(t * 1.3) * 5, by + 92, bx - 2, by + 118)
      ctx.stroke()
      for (let i = 0; i < 10; i++) {
        const ang = -0.9 + i * 0.24 + (i % 3) * 0.05
        const phase = (t * 0.24 + i * 0.137) % 1
        const dist = 92 - phase * 58
        const px = bx + Math.cos(ang) * dist
        const py = by + 22 + Math.sin(ang) * dist * 0.5 + (i % 2) * 10
        ctx.save()
        ctx.translate(px, py)
        ctx.rotate(i * 0.9 + t * 0.6)
        ctx.fillStyle = `rgba(238,226,200,${0.35 + 0.5 * (1 - phase * 0.5)})`
        ctx.fillRect(-3.5, -2.5, 7, 5)
        ctx.restore()
      }
      if (o.labels) label(ctx, '气球吸起碎纸屑', x - 6, cy + 146, { align: 'center', alpha: 0.74, size: 13.5 })
    }

    /* ④ 碰金属门把 */
    {
      const x = xs[3]
      ctx.save()
      ctx.translate(x, cy)
      const dg = ctx.createLinearGradient(-80, 0, 60, 0)
      dg.addColorStop(0, '#2b2a2e')
      dg.addColorStop(1, '#171a20')
      ctx.fillStyle = dg
      ctx.beginPath()
      ctx.roundRect(-88, -92, 132, 180, 4)
      ctx.fill()
      ctx.strokeStyle = 'rgba(214,182,118,0.16)'
      ctx.lineWidth = 1
      ctx.strokeRect(-76, -80, 108, 70)
      ctx.strokeRect(-76, 0, 108, 74)
      ctx.fillStyle = '#8a6c36'
      ctx.beginPath()
      ctx.ellipse(48, -8, 11, 18, 0, 0, Math.PI * 2)
      ctx.fill()
      const kg = ctx.createRadialGradient(60, -14, 2, 68, -6, 22)
      kg.addColorStop(0, '#ffeab8')
      kg.addColorStop(0.5, '#caa45c')
      kg.addColorStop(1, '#5c4318')
      ctx.fillStyle = kg
      ctx.beginPath()
      ctx.ellipse(68, -6, 19, 16, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      ctx.fillStyle = 'rgba(214,178,140,0.9)'
      ctx.beginPath()
      ctx.ellipse(x + 110, cy - 14, 17, 9, 0.25, 0, Math.PI * 2)
      ctx.fill()
      spark(ctx, x + 84, cy - 18, 11, 0.55 + 0.35 * Math.sin(t * 4), t, 9)
      if (o.labels) label(ctx, '碰金属门把，被电一下', x, cy + 146, { align: 'center', alpha: 0.74, size: 13.5 })
    }

    vignette(ctx, 800, 400, 0.62)
    grain(ctx, 0.45)
    fadeIn(ctx, t)
  },
}
