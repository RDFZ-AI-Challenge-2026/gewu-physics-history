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
  readout,
  sceneBg,
  shadow,
  spark,
  vignette,
} from './kit'

/* ────────────────────────────────────────
 * 罗比逊：转臂（重力矩与电力矩扯平）
 * ──────────────────────────────────────── */
export const armScene: SceneDef = {
  frame: { x: 780, y: 140, w: 620, h: 640 },
  duration: 8.6,
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 470)
    dust(ctx, t, 31, { x: 720, y: 130, w: 760, h: 650 })
    fadeIn(ctx, t)

    const px = 978
    const py = 372

    // 支架：底座 + 立柱
    shadow(ctx, px, 760, 150, 30, 0.5)
    const base = ctx.createLinearGradient(0, 726, 0, 768)
    base.addColorStop(0, '#4a3a24')
    base.addColorStop(1, '#16100a')
    ctx.fillStyle = base
    ctx.beginPath()
    ctx.ellipse(px, 742, 128, 26, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(px - 128, 730, 256, 12)
    ctx.beginPath()
    ctx.ellipse(px, 730, 128, 26, 0, 0, Math.PI * 2)
    ctx.fillStyle = '#3a2d1b'
    ctx.fill()

    const col = ctx.createLinearGradient(px - 12, 0, px + 12, 0)
    col.addColorStop(0, '#241a0b')
    col.addColorStop(0.45, '#9a7b3c')
    col.addColorStop(1, '#1c1408')
    ctx.fillStyle = col
    ctx.fillRect(px - 11, py, 22, 386)

    // 固定电球（右侧支柱，可移动）
    const ap = easeInOut(clamp((t - 0.7) / 1.5)) // 推近
    const fbx = lerp(1350, 1206, ap)
    const fby = 520
    ctx.fillStyle = 'rgba(30,22,12,0.9)'
    ctx.fillRect(fbx - 5, fby + 12, 10, 742 - fby - 12)
    ctx.beginPath()
    ctx.ellipse(fbx, 742, 62, 15, 0, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(58,45,27,0.95)'
    ctx.fill()
    ctx.strokeStyle = gold(0.2)
    ctx.lineWidth = 1
    ctx.stroke()

    // 横臂偏转：电力推开右端（向上）→ 阻尼摆动
    const defl = easeOut(clamp((t - 2.4) / 1.2))
    const phi = 0.2 * defl * (1 + 0.28 * Math.exp(-(t - 2.4) * 1.6) * Math.sin((t - 2.4) * 7.5))
    const R = 202
    const L = 74
    const rx = px + Math.cos(phi) * R
    const ry = py - Math.sin(phi) * R
    const lx = px - Math.cos(phi) * L
    const ly = py + Math.sin(phi) * L

    // 偏角弧
    if (defl > 0.01) {
      ctx.beginPath()
      ctx.arc(px, py, 78, -phi, 0)
      ctx.strokeStyle = gold(0.5)
      ctx.lineWidth = 1.2
      ctx.stroke()
      const mid = -phi / 2
      label(ctx, 'θ', px + Math.cos(mid) * 94, py + Math.sin(mid) * 94, { align: 'center', size: 14.5, alpha: 0.8 })
    }

    // 横臂
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#5f4620'
    ctx.lineWidth = 5.4
    ctx.beginPath()
    ctx.moveTo(lx, ly)
    ctx.lineTo(rx, ry)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(233,204,146,0.85)'
    ctx.lineWidth = 2.2
    ctx.beginPath()
    ctx.moveTo(lx, ly - 0.8)
    ctx.lineTo(rx, ry - 0.8)
    ctx.stroke()

    // 支点
    ctx.fillStyle = '#e3c885'
    ctx.beginPath()
    ctx.arc(px, py, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(40,26,8,0.7)'
    ctx.lineWidth = 1.2
    ctx.stroke()

    // 配重（左）
    ball(ctx, lx, ly, 18, false)
    // 带电球（右）
    ball(ctx, rx, ry, 16, true)
    glow(ctx, rx, ry, 0.75)
    // 固定电球
    ball(ctx, fbx, fby, 16, true)
    glow(ctx, fbx, fby, 0.75 + 0.1 * Math.sin(t * 2))

    // r 的标尺（两球中心连线）
    const rAlpha = clamp((t - 2.9) / 0.8)
    if (rAlpha > 0.01 && o.labels) {
      ctx.save()
      ctx.globalAlpha = rAlpha
      hairline(ctx, rx + 8, ry + 22, fbx - 8, fby - 6, 0.36, 1, [3, 6])
      label(ctx, 'r', (rx + fbx) / 2 + 16, (ry + fby) / 2 + 2, { size: 14, alpha: 0.7 })
      ctx.restore()
    }

    if (o.labels) {
      label(ctx, '横杆', 1094, 342, { alpha: 0.66, size: 13 })
      hairline(ctx, 1090, 348, 1064, 364, 0.3)
      label(ctx, '带电小球 A', 1216, 300, { alpha: 0.66, size: 13 })
      hairline(ctx, 1212, 306, 1190, 330, 0.3)
      label(ctx, '同号电小球 B', 1244, 566, { alpha: 0.66, size: 13 })
      hairline(ctx, 1240, 560, 1224, 538, 0.3)
      label(ctx, '配重', 862, 404, { alpha: 0.66, size: 13, align: 'right' })
      hairline(ctx, 868, 402, 894, 386, 0.3)
      label(ctx, '支点', px - 14, py - 30, { alpha: 0.6, size: 12.5, align: 'right' })
      label(ctx, '重力矩 = 电力矩', px - 148, 694, { align: 'right', alpha: 0.58, size: 12.5 })
    }

    vignette(ctx, 1010, 470, 0.64)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 卡文迪什：同心球壳（外壳带电 → 打开 → 内球没有电）
 * ──────────────────────────────────────── */
export const shellScene: SceneDef = {
  frame: { x: 820, y: 150, w: 600, h: 620 },
  duration: 9.5,
  draw(ctx, t, o) {
    sceneBg(ctx, 1000, 460)
    dust(ctx, t, 37, { x: 760, y: 140, w: 700, h: 620 })
    fadeIn(ctx, t)

    const cx = 1000
    const cy = 452
    const R = 122
    const charge = clamp((t - 0.8) / 1.0)
    const open = easeInOut(clamp((t - 2.8) / 1.6)) // 0..1 打开
    const rimA = 0.55 + 0.2 * Math.sin(t * 2.2)

    // 底座与绝缘支柱
    shadow(ctx, cx, 742, 190, 36, 0.5)
    ctx.fillStyle = '#33271a'
    ctx.beginPath()
    ctx.ellipse(cx, 728, 170, 34, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(150,180,214,0.22)'
    ctx.fillRect(cx - 8, cy + R, 16, 728 - cy - R)

    // 内球（绝缘杆托着）
    const innerY = cy + 20
    ctx.strokeStyle = 'rgba(200,210,220,0.5)'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(cx, innerY + 12)
    ctx.lineTo(cx, cy + R - 8)
    ctx.stroke()
    ball(ctx, cx, innerY, 15, true)
    const innerLit = clamp((t - 5.6) / 0.8)
    if (innerLit > 0) {
      // 内球“没有电”——一点微光也没有，只用一圈极淡的标记
      ctx.beginPath()
      ctx.arc(cx, innerY, 26, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(214,182,118,${0.3 * innerLit})`
      ctx.lineWidth = 1
      ctx.setLineDash([2, 5])
      ctx.stroke()
      ctx.setLineDash([])
    }

    // 两个半球壳：开口朝左右外翻（简化为左右两段弧向外平移）
    const d = open * 88
    const drawHalf = (side: -1 | 1, alpha: number) => {
      ctx.save()
      ctx.translate(cx + side * d, cy)
      ctx.rotate(side * open * 0.1)
      ctx.beginPath()
      ctx.arc(0, 0, R, side === 1 ? -Math.PI / 2 : Math.PI / 2, side === 1 ? Math.PI / 2 : (Math.PI * 3) / 2)
      ctx.arc(0, 0, R - 13, side === 1 ? Math.PI / 2 : (Math.PI * 3) / 2, side === 1 ? -Math.PI / 2 : Math.PI / 2, true)
      ctx.closePath()
      const g = ctx.createLinearGradient(-R, -R, R, R)
      g.addColorStop(0, `rgba(180,196,214,${0.42 * alpha})`)
      g.addColorStop(0.5, `rgba(120,140,162,${0.36 * alpha})`)
      g.addColorStop(1, `rgba(70,86,104,${0.34 * alpha})`)
      ctx.fillStyle = g
      ctx.fill()
      ctx.strokeStyle = `rgba(236,242,250,${0.55 * alpha})`
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.restore()
    }
    drawHalf(-1, 1)
    drawHalf(1, 1)

    // 带电：壳面泛薄蓝光
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    for (const side of [-1, 1] as const) {
      ctx.beginPath()
      ctx.arc(cx + side * d, cy, R - 6, 0, Math.PI * 2)
      ctx.strokeStyle = cool(0.16 * charge * rimA)
      ctx.lineWidth = 16
      ctx.stroke()
    }
    ctx.restore()
    // 外表面电荷点
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + 0.1
      const x = cx + Math.cos(a) * (R - 5)
      const y = cy + Math.sin(a) * (R - 5)
      ctx.fillStyle = cool(0.55 * charge)
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    }
    if (charge > 0.02 && open < 0.6) {
      spark(ctx, cx - R + 6, cy - 40, 11, charge * rimA * 0.8, t, 2)
      spark(ctx, cx + R - 10, cy + 46, 9, charge * rimA * 0.7, t, 6)
    }

    // 充电导线（左上方接入，随后撤走）
    const wireIn = clamp((t - 0.3) / 0.7)
    const wireOut = clamp((t - 2.0) / 0.6)
    if (wireOut < 1) {
      const wx1 = lerp(760, 900, wireIn) - wireOut * 90
      const wy1 = 300
      const wx2 = 1000 - R * 0.72 + open * 0
      const wy2 = 452 - R * 0.72
      ctx.strokeStyle = gold(0.6)
      ctx.lineWidth = 2.4
      ctx.beginPath()
      ctx.moveTo(wx1, wy1)
      ctx.quadraticCurveTo(lerp(wx1, wx2, 0.5) + 20, 260, wx2, wy2)
      ctx.stroke()
      glow(ctx, wx2, wy2, 0.7 * wireIn * (1 - wireOut), 30, [200, 220, 255])
    }

    // 验电器（右侧：两个小球挂在丝线上，始终合拢）
    const ex = 1276
    const ey = 470
    const ext = easeInOut(clamp((t - 4.2) / 1.0))
    const exx = lerp(1390, ex, ext)
    ctx.save()
    ctx.globalAlpha = ext
    // 支架
    ctx.fillStyle = 'rgba(40,30,18,0.9)'
    ctx.fillRect(exx - 3, ey - 44, 6, 120)
    ctx.beginPath()
    ctx.ellipse(exx, ey + 78, 42, 11, 0, 0, Math.PI * 2)
    ctx.fill()
    // 顶帽
    ctx.fillStyle = '#b08d4d'
    ctx.beginPath()
    ctx.ellipse(exx, ey - 46, 16, 6, 0, 0, Math.PI * 2)
    ctx.fill()
    // 两根丝 + 两只小球（贴着，不张开）
    ctx.strokeStyle = ivory(0.35)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(exx - 4, ey - 44)
    ctx.lineTo(exx - 5, ey + 8)
    ctx.moveTo(exx + 4, ey - 44)
    ctx.lineTo(exx + 5, ey + 8)
    ctx.stroke()
    ctx.fillStyle = '#e6dcc4'
    ctx.beginPath()
    ctx.arc(exx - 5, ey + 16, 6, 0, Math.PI * 2)
    ctx.arc(exx + 5, ey + 16, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    if (o.labels) {
      label(ctx, '外壳（两个半球拼成）', cx - R - 12, cy - R - 12, { align: 'right', alpha: 0.66, size: 13 })
      hairline(ctx, cx - R - 8, cy - R - 6, cx - R + 18, cy - R + 14, 0.3)
      const il = clamp((t - 4.2) / 0.7)
      ctx.globalAlpha = il
      label(ctx, '内球（绝缘杆托着）', cx - 152, innerY + 28, { align: 'right', alpha: 0.68, size: 13 })
      hairline(ctx, cx - 148, innerY + 24, cx - 28, innerY + 6, 0.3, 0.8, [3, 5])
      ctx.globalAlpha = 1
      label(ctx, '验电器', exx, ey + 108, { align: 'center', alpha: 0.66 * ext, size: 12.5 })
      const wa = clamp((t - 0.5) / 0.5) * (1 - clamp((t - 2.0) / 0.6))
      label(ctx, '导线', cx - 126, 296, { align: 'right', alpha: 0.62 * wa, size: 12.5 })
    }

    vignette(ctx, 1000, 460, 0.64)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 库仑：电摆（吸力）
 * ──────────────────────────────────────── */
export const pendulumScene: SceneDef = {
  frame: { x: 820, y: 130, w: 560, h: 640 },
  duration: 9.5,
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 460)
    dust(ctx, t, 41, { x: 760, y: 120, w: 640, h: 660 })
    fadeIn(ctx, t)

    const px = 986
    const py = 148
    const L = 350

    // 吊点
    ctx.fillStyle = '#b08d4d'
    ctx.beginPath()
    ctx.ellipse(px, py, 20, 7, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = gold(0.24)
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(px - 46, py - 6)
    ctx.lineTo(px + 46, py - 6)
    ctx.stroke()

    // 摆幅随时间衰减；被右侧小球吸着，平衡点偏右
    const rest = 0.1
    const amp = 0.25 * Math.exp(-Math.max(0, t - 0.7) * 0.28)
    const swing = amp * Math.cos((t - 0.7) * 2.5)
    const th = rest + swing
    const bx = px + Math.sin(th) * L
    const by = py + Math.cos(th) * L

    // 右侧固定的异号小球
    const fx = 1178
    const fy = 486
    ctx.fillStyle = 'rgba(31,23,13,0.92)'
    ctx.fillRect(fx - 4, fy + 12, 8, 742 - fy - 12)
    ctx.beginPath()
    ctx.ellipse(fx, 742, 44, 11, 0, 0, Math.PI * 2)
    ctx.fill()

    // 丝线
    ctx.strokeStyle = rgbaIvory(0.36)
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(px, py)
    ctx.lineTo(bx, by)
    ctx.stroke()

    // 固定球
    ball(ctx, fx, fy, 14, true)
    glow(ctx, fx, fy, 0.6, 42, [255, 190, 140])
    ctx.fillStyle = 'rgba(40,22,6,0.8)'
    ctx.font = '700 14px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('−', fx, fy - 1)

    // 摆球
    ball(ctx, bx, by, 15, true)
    glow(ctx, bx, by, 0.7)
    ctx.fillStyle = 'rgba(38,20,4,0.82)'
    ctx.font = '700 15px Georgia, serif'
    ctx.fillText('+', bx, by - 1)

    // 两球之间的 r
    const rA = clamp((t - 1.0) / 0.8)
    if (rA > 0.01 && o.labels) {
      ctx.save()
      ctx.globalAlpha = rA
      hairline(ctx, bx + 14, by + 6, fx - 12, fy - 6, 0.34, 1, [3, 6])
      label(ctx, 'r', (bx + fx) / 2 + 14, (by + fy) / 2 + 6, { size: 14, alpha: 0.7 })
      ctx.restore()
    }

    if (o.labels) {
      label(ctx, '固定的异号小球', fx + 24, fy + 34, { align: 'left', alpha: 0.66, size: 13 })
      hairline(ctx, fx + 20, fy + 30, fx + 10, fy + 12, 0.3)
      label(ctx, '看它摆得快慢', px - 92, 214, { align: 'left', alpha: 0.62, size: 13 })
      label(ctx, '细线', px + 16, 320, { align: 'left', alpha: 0.56, size: 12.5 })
      label(ctx, '带电的小球', bx - 16, by + 34, { align: 'right', alpha: 0.66, size: 13 })
      hairline(ctx, bx - 12, by + 26, bx - 5, by + 12, 0.3)
    }

    vignette(ctx, 1010, 470, 0.64)
    grain(ctx, 0.45)
  },
}


/* ────────────────────────────────────────
 * 扭秤量不了吸力：异号两球一靠近就吸到一起，横杆晃个不停
 * ──────────────────────────────────────── */
export const torsionFailScene: SceneDef = {
  frame: { x: 780, y: 130, w: 560, h: 650 },
  duration: 9.4,
  draw(ctx, t, o) {
    sceneBg(ctx, 1005, 450)
    dust(ctx, t, 53, { x: 760, y: 110, w: 620, h: 690 })
    fadeIn(ctx, t)

    const cx = 990
    const pivotY = 454
    const jarTop = 252
    const jarBot = 668
    const jarW = 172

    // 底座
    const bg = ctx.createLinearGradient(0, jarBot, 0, jarBot + 64)
    bg.addColorStop(0, '#5d4720')
    bg.addColorStop(1, '#241a0b')
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.ellipse(cx, jarBot + 14, 204, 38, 0, 0, Math.PI * 2)
    ctx.fill()

    // 玻璃缸
    const gg = ctx.createLinearGradient(cx - jarW, 0, cx + jarW, 0)
    gg.addColorStop(0, 'rgba(130,175,225,0.08)')
    gg.addColorStop(0.2, 'rgba(200,225,250,0.03)')
    gg.addColorStop(0.55, 'rgba(180,212,248,0.05)')
    gg.addColorStop(1, 'rgba(110,150,200,0.09)')
    ctx.fillStyle = gg
    ctx.beginPath()
    ctx.rect(cx - jarW, jarTop, jarW * 2, jarBot - jarTop)
    ctx.ellipse(cx, jarBot, jarW, 30, 0, 0, Math.PI, false)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(cx, jarTop, jarW, 24, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(180,214,250,0.18)'
    ctx.lineWidth = 1.3
    ctx.beginPath()
    ctx.moveTo(cx - jarW, jarTop)
    ctx.lineTo(cx - jarW, jarBot)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + jarW, jarTop)
    ctx.lineTo(cx + jarW, jarBot)
    ctx.stroke()

    // 盖与顶钮
    const lid = ctx.createLinearGradient(0, jarTop - 40, 0, jarTop + 14)
    lid.addColorStop(0, '#3e2e13')
    lid.addColorStop(0.42, '#8b6c35')
    lid.addColorStop(0.62, '#b08d4d')
    lid.addColorStop(1, '#3e2e13')
    ctx.fillStyle = lid
    ctx.beginPath()
    ctx.ellipse(cx, jarTop - 8, jarW + 8, 28, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(20,13,5,0.62)'
    ctx.beginPath()
    ctx.ellipse(cx, jarTop + 2, jarW + 4, 20, 0, 0, Math.PI * 2)
    ctx.fill()
    const kg = ctx.createLinearGradient(cx - 28, 0, cx + 28, 0)
    kg.addColorStop(0, '#6c5425')
    kg.addColorStop(0.5, '#c9a45c')
    kg.addColorStop(1, '#6c5425')
    ctx.fillStyle = kg
    ctx.beginPath()
    ctx.roundRect(cx - 26, jarTop - 48, 52, 16, 6)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(cx, jarTop - 50, 18, 9, 0, 0, Math.PI * 2)
    ctx.fill()

    // 银丝
    ctx.strokeStyle = 'rgba(236,229,214,0.42)'
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(cx, jarTop + 2)
    ctx.lineTo(cx, pivotY)
    ctx.stroke()

    // 时间：固定球从右滑入；接触后被吸住，横杆晃个不停
    const ap = easeOut(clamp((t - 0.9) / 2.4))
    const hit = 3.15
    const after = Math.max(0, t - hit)
    const jitter = after > 0 ? 0.055 * Math.exp(-after * 0.55) * Math.sin(after * 16) : 0
    const pull = 0.14 * easeOut(clamp((t - 1.6) / 1.5))
    const th = pull + jitter

    const L = 112
    const ax = cx + Math.cos(th) * L
    const ay = pivotY + Math.sin(th) * L
    const gap = 30
    const farX = 1348
    const bx = lerp(farX, ax + gap, ap)
    const by = ay

    // 横杆与配重
    ctx.save()
    ctx.translate(cx, pivotY)
    ctx.rotate(th)
    ctx.strokeStyle = '#c9a45c'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(-74, 0)
    ctx.lineTo(L, 0)
    ctx.stroke()
    ctx.fillStyle = '#b08d4d'
    ctx.beginPath()
    ctx.arc(-74, 0, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    ctx.fillStyle = 'rgba(201,164,92,0.85)'
    ctx.beginPath()
    ctx.arc(cx, pivotY, 6, 0, Math.PI * 2)
    ctx.fill()

    // 固定球 B 的玻璃托杆
    ctx.strokeStyle = 'rgba(160,196,230,0.3)'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(bx + 12, by)
    ctx.lineTo(1400, by)
    ctx.stroke()

    // 异号固定球 B
    ball(ctx, bx, by, 15, true)
    glow(ctx, bx, by, 0.5, 42, [255, 180, 130])
    ctx.fillStyle = 'rgba(36,18,4,0.85)'
    ctx.font = '700 15px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('−', bx, by - 1)

    // 横杆上的球 A
    ball(ctx, ax, ay, 15, true)
    glow(ctx, ax, ay, 0.7)
    ctx.fillStyle = 'rgba(36,18,4,0.85)'
    ctx.font = '700 15px Georgia, serif'
    ctx.fillText('+', ax, ay - 1)

    // 接触火花
    if (after > 0) {
      const sA = (1 - clamp(after / 0.5)) * 0.9 + 0.14 * Math.exp(-after * 1.4)
      spark(ctx, (ax + bx) / 2, ay, 13, sA, t, 4)
    }

    // 玻璃反光
    ctx.strokeStyle = 'rgba(200,224,250,0.12)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(cx - jarW + 22, jarTop + 36)
    ctx.lineTo(cx - jarW + 22, jarBot - 30)
    ctx.stroke()

    if (o.labels) {
      label(ctx, '银丝', 884, 340, { align: 'right', alpha: 0.62, size: 12.5 })
      hairline(ctx, 892, 344, cx - 4, 360, 0.3)
      label(ctx, '横杆', 878, 520, { align: 'right', alpha: 0.62, size: 12.5 })
      hairline(ctx, 886, 514, cx - 46, 478, 0.3)
      label(ctx, '异号小球：越靠越吸', 1200, 566, { align: 'left', alpha: 0.66, size: 12.5 })
      hairline(ctx, 1196, 560, 1156, 488, 0.3)
      const la2 = clamp((after - 0.15) / 0.7)
      if (la2 > 0.01) {
        ctx.save()
        ctx.globalAlpha = la2
        label(ctx, '吸到一起，扭秤晃个不停', 990, 752, { align: 'center', alpha: 0.78, size: 13.5 })
        ctx.restore()
      }
    }

    vignette(ctx, 1000, 450, 0.66)
    grain(ctx, 0.45)
  },
}

function rgbaIvory(a: number) {
  return `rgba(236,229,214,${a})`
}

/* ────────────────────────────────────────
 * 泊松：导体内部不受力
 * ──────────────────────────────────────── */
export const poissonScene: SceneDef = {
  frame: { x: 840, y: 160, w: 560, h: 560 },
  duration: 8.0,
  draw(ctx, t, o) {
    sceneBg(ctx, 1000, 450)
    dust(ctx, t, 43, { x: 760, y: 140, w: 640, h: 600 })
    fadeIn(ctx, t)

    const cx = 1000
    const cy = 450
    const R = 118
    const fadeInT = clamp((t - 0.4) / 1.2)

    // 外场示意：几根淡淡的平行线
    ctx.strokeStyle = gold(0.1)
    ctx.lineWidth = 1
    for (let i = -2; i <= 2; i++) {
      const y = cy + i * 46
      ctx.beginPath()
      ctx.moveTo(790, y)
      ctx.lineTo(1226, y)
      ctx.stroke()
    }

    // 导体球
    shadow(ctx, cx, cy + R + 26, 120, 26, 0.35)
    const sg = ctx.createRadialGradient(cx - 44, cy - 50, 16, cx, cy, R + 8)
    sg.addColorStop(0, '#d8e2ee')
    sg.addColorStop(0.45, '#8b9cb0')
    sg.addColorStop(0.85, '#49566a')
    sg.addColorStop(1, '#2a3444')
    ctx.fillStyle = sg
    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(228,236,246,0.34)'
    ctx.lineWidth = 1.4
    ctx.stroke()
    // 表面电荷
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + 0.12
      const x = cx + Math.cos(a) * (R - 7)
      const y = cy + Math.sin(a) * (R - 7)
      const p = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 0.6)
      ctx.fillStyle = cool(0.45 + 0.25 * p)
      ctx.beginPath()
      ctx.arc(x, y, 2.1, 0, Math.PI * 2)
      ctx.fill()
    }

    // 内部一点：八个方向的小箭头，先后熄灭
    const out = clamp((t - 1.2) / 2.4)
    if (out < 1) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2
        const local = clamp(out * 1.6 - i * 0.07)
        const alpha = (1 - local) * fadeInT * 0.8
        if (alpha <= 0.01) continue
        const r0 = 10
        const r1 = 10 + 44 * (0.25 + 0.75 * local)
        arrow(ctx, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, {
          color: gold(alpha),
          width: 1.3,
          head: 5.5,
        })
      }
    }
    // 中心点
    const dotA = clamp((t - 0.6) / 0.8)
    ctx.fillStyle = `rgba(248,232,186,${0.95 * dotA})`
    ctx.beginPath()
    ctx.arc(cx, cy, 4.2, 0, Math.PI * 2)
    ctx.fill()
    glow(ctx, cx, cy, 0.5 * dotA * (1 - out * 0.5), 26, [255, 232, 180])

    // 等势圆（V）
    const eq = clamp((t - 3.6) / 1.4)
    if (eq > 0) {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.arc(cx, cy, R + 40 + i * 42 + eq * 10, 0, Math.PI * 2)
        ctx.strokeStyle = gold((0.2 - i * 0.045) * eq)
        ctx.lineWidth = 1
        ctx.setLineDash([3, 7])
        ctx.stroke()
        ctx.setLineDash([])
      }
      label(ctx, 'V = 常数', cx + R + 86, cy - R - 44, { align: 'left', alpha: 0.55 * eq, size: 12.5 })
    }

    if (o.labels) {
      label(ctx, '带电导体', cx - R - 14, cy - 6, { align: 'right', alpha: 0.64, size: 13 })
      hairline(ctx, cx - R - 10, cy - 2, cx - R + 12, cy + 2, 0.3)
      readout(ctx, 858, 700, '导体内部任一点', 'F = 0', { alpha: clamp((t - 3.6) / 0.9), size: 30 })
    }

    vignette(ctx, 1000, 450, 0.64)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 格林：闭合曲面、法线、流线（手稿插图感）
 * ──────────────────────────────────────── */
export const greenScene: SceneDef = {
  frame: { x: 780, y: 150, w: 640, h: 600 },
  duration: 9.0,
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 450)
    dust(ctx, t, 47, { x: 740, y: 140, w: 660, h: 620 })
    fadeIn(ctx, t)

    const cx = 1010
    const cy = 452
    const draw = easeInOut(clamp((t - 0.5) / 2.2))

    // 闭合曲线（不规则闭合面）
    const pt = (a: number, r: number) => {
      const k = 1 + 0.13 * Math.sin(3 * a + 0.4) + 0.06 * Math.cos(5 * a)
      return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.86] as const
    }
    // 内部淡填充
    ctx.beginPath()
    const seg = 90
    for (let i = 0; i <= seg * draw; i++) {
      const a = (i / seg) * Math.PI * 2
      const [x, y] = pt(a, 196)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    if (draw >= 1) ctx.closePath()
    ctx.fillStyle = 'rgba(214,182,118,0.035)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(232,214,172,0.72)'
    ctx.lineWidth = 1.6
    ctx.stroke()

    // 法线
    const nl = clamp((t - 2.4) / 1.2)
    if (nl > 0) {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.15
        const [x, y] = pt(a, 196)
        const nx = x - cx
        const ny = y - cy
        const l = Math.hypot(nx, ny)
        const ux = nx / l
        const uy = ny / l
        const len = 34 * nl
        arrow(ctx, x, y, x + ux * len, y + uy * len, { color: gold(0.42 * nl), width: 1, head: 5 })
      }
    }

    // 内部与外部的流线（细金线）
    const fl = clamp((t - 3.0) / 2.2)
    if (fl > 0) {
      for (let i = 0; i < 5; i++) {
        const off = (i - 2) * 46
        ctx.beginPath()
        for (let j = 0; j <= 60 * fl; j++) {
          const u = j / 60
          const x = 780 + u * 470
          const y = cy + off + Math.sin(u * Math.PI * 2 + i) * 16
          if (j === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = gold(0.16 * fl)
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    // 内部一点 + 小箭头
    const dl = clamp((t - 4.0) / 1.0)
    if (dl > 0) {
      ctx.fillStyle = `rgba(248,232,186,${0.9 * dl})`
      ctx.beginPath()
      ctx.arc(cx, cy, 3.6, 0, Math.PI * 2)
      ctx.fill()
    }

    if (o.labels) {
      label(ctx, '边界曲面 S', cx, cy - 250, { align: 'center', alpha: 0.66 * clamp((t - 1.6) / 0.8), size: 13.5 })
      label(ctx, '外法线 n', cx + 236, cy - 150, { align: 'left', alpha: 0.64 * nl, size: 13 })
      label(ctx, '区域 V', cx + 22, cy + 24, { align: 'left', alpha: 0.62 * dl, size: 13 })
    }

    vignette(ctx, 1010, 450, 0.64)
    grain(ctx, 0.45)
  },
}

/* ────────────────────────────────────────
 * 高斯：辐射线、同心球面、通量
 * ──────────────────────────────────────── */
export const gaussScene: SceneDef = {
  frame: { x: 780, y: 150, w: 640, h: 600 },
  draw(ctx, t, o) {
    sceneBg(ctx, 1010, 450)
    dust(ctx, t, 53, { x: 760, y: 120, w: 640, h: 640 })

    const cx = 1010
    const cy = 452

    // 同心球面（透视成椭圆）
    for (let i = 0; i < 3; i++) {
      const a = (t * 0.12 + i * 0.33) % 1
      const r = 70 + a * 230
      ctx.beginPath()
      ctx.ellipse(cx, cy, r, r * 0.92, 0, 0, Math.PI * 2)
      ctx.strokeStyle = gold(0.26 * (1 - a))
      ctx.lineWidth = 1.1
      ctx.stroke()
    }

    // 辐射线
    const n = 18
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.1
      const r1 = 30
      const r2 = 280
      const grad = ctx.createLinearGradient(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2)
      grad.addColorStop(0, gold(0.34))
      grad.addColorStop(1, gold(0.02))
      ctx.strokeStyle = grad
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2)
      ctx.stroke()

      // 沿线游走的光点
      for (let k = 0; k < 2; k++) {
        const u = (((t * 0.22 + i * 0.13 + k * 0.5) % 1) + 1) % 1
        const rr = 30 + u * 250
        ctx.fillStyle = `rgba(248,232,186,${0.5 * (1 - u)})`
        ctx.beginPath()
        ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // 中心
    glow(ctx, cx, cy, 0.9, 90, [255, 220, 160])
    ctx.fillStyle = '#f6e6bf'
    ctx.beginPath()
    ctx.arc(cx, cy, 8, 0, Math.PI * 2)
    ctx.fill()

    // 远处一点小火花
    spark(ctx, 1352, 660, 14, 0.45 + 0.2 * Math.sin(t * 2.1), t, 9)

    if (o.labels) {
      label(ctx, '穿过球面的通量', cx + 150, cy - 214, { align: 'left', alpha: 0.58, size: 13 })
      hairline(ctx, cx + 144, cy - 206, cx + 96, cy - 120, 0.28)
    }

    vignette(ctx, 1010, 450, 0.64)
    grain(ctx, 0.45)
  },
}
