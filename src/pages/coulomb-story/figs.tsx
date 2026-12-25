import type { CSSProperties } from 'react'

/**
 * 推导卡里的小图：普通论文插图那种线条图（墨线 + 细字），不做花哨动效。
 * 另含罗比逊页的双对数示意图。
 */

const INK = '#4d3e2b'
const SOFT = '#8b7553'
const WASH = 'rgba(91, 74, 51, 0.06)'
// 深蓝画面上的图表配色（暖金 / 象牙白）
const INK_D = '#efdcb2'
const SOFT_D = '#c2ac84'
const txtD: CSSProperties = {
  fontFamily: "'Songti SC','STSong','Noto Serif SC',serif",
  fill: INK_D,
}
const numD: CSSProperties = {
  fontFamily: "'Baskerville','Georgia','Times New Roman',serif",
  fill: INK_D,
}

const txt: CSSProperties = {
  fontFamily: "'Songti SC','STSong','Noto Serif SC',serif",
  fill: INK,
}
const num: CSSProperties = {
  fontFamily: "'Baskerville','Georgia','Times New Roman',serif",
  fill: INK,
}

/* D1 · 为什么是平方：均匀发出，穿过的球面面积按 r² 长 */
function FigD1() {
  const O = { x: 46, y: 118 }
  const rays = [-48, -30, -12, 6, 24]
  const R1 = 70
  const R2 = 118
  const rad = (d: number) => (d * Math.PI) / 180
  return (
    <svg viewBox="0 0 380 170" className="cx-fig" aria-hidden="true">
      <defs>
        <clipPath id="cwD1">
          <path
            d={`M ${O.x} ${O.y} L ${O.x + 200 * Math.cos(rad(-50))} ${O.y + 200 * Math.sin(rad(-50))}
                L ${O.x + 200 * Math.cos(rad(30))} ${O.y + 200 * Math.sin(rad(30))} Z`}
          />
        </clipPath>
      </defs>
      <g clipPath="url(#cwD1)">
        <circle cx={O.x} cy={O.y} r={R1} fill="none" stroke={INK} strokeWidth="1.2" />
        <circle cx={O.x} cy={O.y} r={R2} fill="none" stroke={INK} strokeWidth="1.2" />
      </g>
      {rays.map((d) => (
        <line
          key={d}
          x1={O.x}
          y1={O.y}
          x2={O.x + 132 * Math.cos(rad(d))}
          y2={O.y + 132 * Math.sin(rad(d))}
          stroke={INK}
          strokeWidth="0.9"
          strokeDasharray={d === -12 ? '4 3' : undefined}
        />
      ))}
      <circle cx={O.x} cy={O.y} r="2.6" fill={INK} />
      <text x={O.x - 10} y={O.y + 6} style={num} fontSize="13" fontStyle="italic">
        O
      </text>
      {/* 两块小面 A1（内） A2（外），沿 0° 射线 */}
      <line x1={O.x + R1} y1={O.y - 5} x2={O.x + R1} y2={O.y + 5} stroke={INK} strokeWidth="3" />
      <line x1={O.x + R2} y1={O.y - 8} x2={O.x + R2} y2={O.y + 8} stroke={INK} strokeWidth="4" />
      <text x={O.x + R1 - 6} y={O.y + 21} style={num} fontSize="12" fontStyle="italic">
        A₁
      </text>
      <text x={O.x + R2 - 8} y={O.y + 24} style={num} fontSize="12" fontStyle="italic">
        A₂
      </text>
      <text x={O.x + 62} y={O.y - 30} style={num} fontSize="13" fontStyle="italic">
        r
      </text>
      <text x={O.x + 92} y={O.y - 56} style={num} fontSize="13" fontStyle="italic">
        2r
      </text>
      <text x={230} y={44} style={txt} fontSize="12.5">
        总量 Φ 不变
      </text>
      <text x={230} y={66} style={txt} fontSize="12.5">
        同一块面积：
      </text>
      <text x={230} y={88} style={num} fontSize="15">
        ∝ 1 / r²
      </text>
      <text x={230} y={110} style={txt} fontSize="11.5" fill={SOFT}>
        距离 2r → 只剩 1/4
      </text>
    </svg>
  )
}

/* D2 · 球壳：双锥两块小面，力 ∝ A/r² 恰相等反向 */
function FigD2() {
  const C = { x: 190, y: 86 }
  const R = 72
  const P = { x: 150, y: 86 }
  // 双锥边界（与壳相交的近似点）
  const ru = { x: 259.9, y: 68.7 }
  const rd = { x: 259.9, y: 103.3 }
  const lu = { x: 118.2, y: 80.7 }
  const ld = { x: 118.2, y: 91.3 }
  return (
    <svg viewBox="0 0 380 170" className="cx-fig" aria-hidden="true">
      {/* 壳（内外两圈） */}
      <circle cx={C.x} cy={C.y} r={R} fill={WASH} stroke={INK} strokeWidth="1.5" />
      <circle cx={C.x} cy={C.y} r={R - 4} fill="none" stroke={INK} strokeWidth="0.8" />
      {/* 双锥 */}
      <path d={`M ${P.x} ${P.y} L ${ru.x} ${ru.y} A ${R} ${R} 0 0 1 ${rd.x} ${rd.y} Z`} fill="rgba(91,74,51,0.08)" />
      <path d={`M ${P.x} ${P.y} L ${lu.x} ${lu.y} A ${R} ${R} 0 0 0 ${ld.x} ${ld.y} Z`} fill="rgba(91,74,51,0.08)" />
      <line x1={P.x} y1={P.y} x2={ru.x} y2={ru.y} stroke={INK} strokeWidth="0.9" />
      <line x1={P.x} y1={P.y} x2={rd.x} y2={rd.y} stroke={INK} strokeWidth="0.9" />
      <line x1={P.x} y1={P.y} x2={lu.x} y2={lu.y} stroke={INK} strokeWidth="0.9" />
      <line x1={P.x} y1={P.y} x2={ld.x} y2={ld.y} stroke={INK} strokeWidth="0.9" />
      {/* 中线 */}
      <line x1={lu.x} y1={lu.y} x2={rd.x} y2={rd.y} stroke={SOFT} strokeWidth="0.8" strokeDasharray="3 3" />
      {/* 两块小面加粗 */}
      <path d={`M ${lu.x - 1} ${lu.y} A ${R} ${R} 0 0 0 ${ld.x - 1} ${ld.y}`} fill="none" stroke={INK} strokeWidth="3.2" />
      <path d={`M ${ru.x + 1} ${ru.y} A ${R} ${R} 0 0 1 ${rd.x + 1} ${rd.y}`} fill="none" stroke={INK} strokeWidth="4.2" />
      {/* P 点 */}
      <circle cx={P.x} cy={P.y} r="2.6" fill={INK} />
      <text x={P.x - 4} y={P.y - 10} style={num} fontSize="13" fontStyle="italic">
        P
      </text>
      <text x={106} y={104} style={num} fontSize="12" fontStyle="italic">
        A₁
      </text>
      <text x={266} y={88} style={num} fontSize="12" fontStyle="italic">
        A₂
      </text>
      <text x={128} y={78} style={num} fontSize="11.5" fontStyle="italic">
        r₁
      </text>
      <text x={196} y={72} style={num} fontSize="11.5" fontStyle="italic">
        r₂
      </text>
      <text x={16} y={158} style={num} fontSize="13">
        A₁ : A₂ = r₁² : r₂²
      </text>
      <text x={186} y={158} style={num} fontSize="13">
        ⇒ A / r² 相同
      </text>
    </svg>
  )
}

/* D3 · 扭秤：F·L = κθ */
function FigD3() {
  const P = { x: 186, y: 68 }
  const L = 104
  const th = (10 * Math.PI) / 180
  const rEnd = { x: P.x + L * Math.cos(-th), y: P.y + L * Math.sin(-th) }
  const lEnd = { x: P.x - L * Math.cos(-th), y: P.y - L * Math.sin(-th) }
  return (
    <svg viewBox="0 0 380 170" className="cx-fig" aria-hidden="true">
      {/* 银丝 */}
      <line x1={P.x} y1="12" x2={P.x} y2={P.y} stroke={INK} strokeWidth="1.1" />
      <text x={P.x + 8} y="28" style={txt} fontSize="11.5">
        银丝（κ）
      </text>
      {/* 水平参考 + 角弧 */}
      <line x1={P.x} y1={P.y} x2={P.x + 112} y2={P.y} stroke={SOFT} strokeWidth="0.8" strokeDasharray="3 3" />
      <path
        d={`M ${P.x + 58} ${P.y} A 58 58 0 0 0 ${P.x + 58 * Math.cos(th)} ${P.y - 58 * Math.sin(th)}`}
        fill="none"
        stroke={INK}
        strokeWidth="1"
      />
      <text x={P.x + 64} y={P.y - 8} style={num} fontSize="13" fontStyle="italic">
        θ
      </text>
      {/* 横杆 */}
      <line x1={lEnd.x} y1={lEnd.y} x2={rEnd.x} y2={rEnd.y} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* 轴 */}
      <circle cx={P.x} cy={P.y} r="3.6" fill={INK} />
      {/* 配重与带电球 */}
      <circle cx={lEnd.x} cy={lEnd.y} r="6.5" fill="none" stroke={INK} strokeWidth="1.4" />
      <circle cx={rEnd.x} cy={rEnd.y} r="6" fill={INK} />
      {/* 力 F：垂直于杆推球 */}
      <line
        x1={rEnd.x}
        y1={rEnd.y}
        x2={rEnd.x - 20 * Math.sin(th)}
        y2={rEnd.y - 26 * Math.cos(th)}
        stroke={INK}
        strokeWidth="1.4"
      />
      <path
        d={`M ${rEnd.x - 20 * Math.sin(th)} ${rEnd.y - 26 * Math.cos(th)}
            l ${-6 * Math.cos(th)} ${6 * Math.sin(th) + 0}
            m ${6 * Math.cos(th)} ${-6 * Math.sin(th)}
            l ${6 * Math.cos(th)} ${-6 * Math.sin(th)}`}
        stroke={INK}
        strokeWidth="1.4"
        fill="none"
      />
      <text x={rEnd.x - 4} y={rEnd.y - 32} style={num} fontSize="13" fontStyle="italic">
        F
      </text>
      <text x={(P.x + rEnd.x) / 2 - 2} y={rEnd.y - 12} style={num} fontSize="12" fontStyle="italic">
        L
      </text>
      <text x={lEnd.x - 26} y={lEnd.y + 18} style={txt} fontSize="11.5">
        配重
      </text>
      <text x={16} y={158} style={num} fontSize="14">
        F · L = κ · θ  ⇒  F ∝ θ
      </text>
    </svg>
  )
}

/* D4 · 公式怎么拼出来：两块证据 → 一行公式 */
function FigD4() {
  return (
    <svg viewBox="0 0 380 170" className="cx-fig" aria-hidden="true">
      <rect x="10" y="10" width="172" height="52" rx="4" fill={WASH} stroke={INK} strokeWidth="0.9" />
      <text x="96" y="28" textAnchor="middle" style={txt} fontSize="11.5" fill={SOFT}>
        扭秤 1785 · 电摆 1787（测过）
      </text>
      <text x="96" y="50" textAnchor="middle" style={num} fontSize="16">
        F ∝ 1 / r²
      </text>
      <rect x="198" y="10" width="172" height="52" rx="4" fill={WASH} stroke={INK} strokeWidth="0.9" />
      <text x="284" y="28" textAnchor="middle" style={txt} fontSize="11.5" fill={SOFT}>
        类比引力（假定，未测）
      </text>
      <text x="284" y="50" textAnchor="middle" style={num} fontSize="16">
        F ∝ q₁ · q₂
      </text>
      <path d="M 96 62 V 76 H 190 V 94" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M 284 62 V 76 H 190" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M 190 96 l -4 -7 h 8 Z" fill={INK} />
      <rect x="44" y="98" width="292" height="50" rx="4" fill="rgba(91,74,51,0.1)" stroke={INK} strokeWidth="1.2" />
      <text x="190" y="131" textAnchor="middle" style={num} fontSize="22" fontStyle="italic">
        F = k · q₁q₂ / r²
      </text>
      <text x="190" y="162" textAnchor="middle" style={txt} fontSize="11" fill={SOFT}>
        k 由单位制定：SI 中 k = 1/(4πε₀)
      </text>
    </svg>
  )
}


/* D5 · 电摆：把重力换成电吸力，两个摆对照 */
function FigD5() {
  return (
    <svg viewBox="0 0 380 170" className="cx-fig" aria-hidden="true">
      {/* 左：地面单摆 */}
      <line x1="26" y1="18" x2="154" y2="18" stroke={INK} strokeWidth="1.6" />
      <line x1="90" y1="18" x2="90" y2="80" stroke={INK} strokeWidth="1" />
      <circle cx="90" cy="86" r="8" fill={WASH} stroke={INK} strokeWidth="1.4" />
      <path d="M 70 86 A 20 20 0 0 0 110 86" fill="none" stroke={SOFT} strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="90" y1="86" x2="90" y2="112" stroke={SOFT} strokeWidth="0.9" />
      <path d="M 86 108 l 4 7 l 4 -7" fill="none" stroke={SOFT} strokeWidth="0.9" />
      <text x={104} y={112} style={num} fontSize="11.5" fill={SOFT}>
        g = GM / R²
      </text>
      <text x={90} y={34} textAnchor="middle" style={txt} fontSize="11.5" fill={SOFT}>
        地面单摆
      </text>
      <text x={90} y={140} textAnchor="middle" style={num} fontSize="13">
        T = 2π√(L/g) ∝ R
      </text>
      <text x={90} y={158} textAnchor="middle" style={txt} fontSize="11" fill={SOFT}>
        摆长 L、引力源固定
      </text>

      {/* 右：电摆 */}
      <line x1="214" y1="18" x2="354" y2="18" stroke={INK} strokeWidth="1.6" />
      <line x1="252" y1="18" x2="252" y2="80" stroke={INK} strokeWidth="1" />
      <circle cx="252" cy="86" r="8" fill={WASH} stroke={INK} strokeWidth="1.4" />
      <text x={238} y={106} style={num} fontSize="11" fill={SOFT}>
        q
      </text>
      {/* 固定异号球 */}
      <circle cx="330" cy="88" r="11" fill={WASH} stroke={INK} strokeWidth="1.5" />
      <text x={330} y={92} textAnchor="middle" style={num} fontSize="12">
        −Q
      </text>
      <line x1="278" y1="86" x2="316" y2="87" stroke={INK} strokeWidth="1" strokeDasharray="3 2" />
      <text x={296} y={78} textAnchor="middle" style={num} fontSize="11.5" fontStyle="italic">
        r
      </text>
      <text x={284} y={34} textAnchor="middle" style={txt} fontSize="11.5" fill={SOFT}>
        电摆（细线吊带电小球）
      </text>
      <text x={284} y={140} textAnchor="middle" style={num} fontSize="13">
        T = 2π√(L/a)，a = F/m
      </text>
      <text x={284} y={158} textAnchor="middle" style={num} fontSize="12.5">
        F ∝ 1/r²  ⇒  T ∝ r
      </text>
    </svg>
  )
}


/* 扭秤记录：三根柱，相对力 1 : 4 : 16，对照距离 36 : 18 : 8.5 */
export function TorsionBars() {
  const base = 108
  const items = [
    { r: '36', f: 1, h: 8, x: 64 },
    { r: '18', f: 4, h: 30, x: 160 },
    { r: '8.5', f: 16, h: 80, x: 256 },
  ]
  return (
    <svg viewBox="0 0 360 150" className="cx-fig cx-fig--bars" aria-hidden="true">
      <line x1="34" y1={base} x2="330" y2={base} stroke={INK} strokeWidth="1" />
      {items.map((it) => (
        <g key={it.r}>
          <rect x={it.x} y={base - it.h} width="46" height={it.h} fill="rgba(214,182,118,0.26)" stroke={INK} strokeWidth="1.1" />
          <text x={it.x + 23} y={base - it.h - 8} textAnchor="middle" style={numD} fontSize="17" fill={INK_D}>
            {it.f}
          </text>
          <text x={it.x + 23} y={base + 19} textAnchor="middle" style={numD} fontSize="14.5" fill={SOFT_D}>
            r = {it.r}
          </text>
        </g>
      ))}
      <text x={34} y="19" style={txtD} fontSize="14.5" fill={SOFT_D}>
        相对力 F（拧回角 θ ÷ 36）
      </text>
      <text x={326} y={base + 38} textAnchor="end" style={txtD} fontSize="14.5" fill={SOFT_D}>
        距离减半，力 ×4
      </text>
    </svg>
  )
}

export function CardFig({ id }: { id: string }) {
  if (id === 'D1') return <FigD1 />
  if (id === 'D2') return <FigD2 />
  if (id === 'D3') return <FigD3 />
  if (id === 'D4') return <FigD4 />
  if (id === 'D5') return <FigD5 />
  return null
}

/* 罗比逊 · 双对数图（示意）：斜率 −2.06 对 参考 −2 */
export function ChartLoglog() {
  const lrs = [1.0, 1.32, 1.64, 1.96, 2.28]
  const X = (lr: number) => 50 + (lr - 0.95) * 198
  const Y = (lf: number) => 24 + -lf * 37.5
  const fitted = lrs.map((lr) => ({ x: X(lr), y: Y(-0.6 - 2.06 * (lr - 1)) }))
  const refA = { x: X(0.98), y: Y(-0.5 - 2 * (0.98 - 1)) }
  const refB = { x: X(2.32), y: Y(-0.5 - 2 * (2.32 - 1)) }
  const line = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 380 188" className="cx-fig cx-fig--chart" aria-hidden="true">
      {/* 坐标轴 */}
      <path d="M 44 18 V 160 H 352" fill="none" stroke={INK_D} strokeWidth="1" />
      <text x="346" y="176" textAnchor="end" style={numD} fontSize="12" fontStyle="italic">
        lg r
      </text>
      <text x="52" y="14" style={numD} fontSize="12" fontStyle="italic">
        lg F
      </text>
      {/* 参考斜率 −2 */}
      <line x1={refA.x} y1={refA.y} x2={refB.x} y2={refB.y} stroke={SOFT_D} strokeWidth="1" strokeDasharray="4 3" />
      {/* 实测拟合线 */}
      <path d={line(fitted)} fill="none" stroke={INK_D} strokeWidth="1.6" />
      {fitted.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.2" fill={INK_D} />
      ))}
      <text x={222} y={38} style={numD} fontSize="12">
        实测 −2.06
      </text>
      <text x={270} y={126} style={numD} fontSize="12" fill={SOFT_D}>
        参考 −2
      </text>
    </svg>
  )
}

/* 深底上的柔和字色（style 里的 fill 会压过 fill 属性，小标注单独写一份） */
const txtSoftD: CSSProperties = { ...txtD, fill: SOFT_D }
const numSoftD: CSSProperties = { ...numD, fill: SOFT_D }

/* 罗比逊 · 指数落在尺上的哪儿：斥力 2.06，吸力（据说）略小于 2 */
export function ExponentFig() {
  const X = (n: number) => 36 + ((n - 1.96) / 0.14) * 292 // 1.96 → 2.10
  const base = 92
  const square = X(2.0)
  const repel = X(2.06)
  const attract = X(1.97)
  return (
    <svg viewBox="0 0 360 150" className="cx-fig cx-fig--exp" aria-hidden="true">
      <text x="12" y="16" style={txtSoftD} fontSize="13">
        把测得的指数 n 放到尺上比一比
      </text>
      <text x="180" y="35" textAnchor="middle" style={txtSoftD} fontSize="13">
        一高一低，取平均才回到 2
      </text>
      {/* 弧线：从吸力到斥力 */}
      <path
        d={`M ${attract + 9} ${base - 15} Q ${(attract + repel) / 2} ${base - 47} ${repel - 9} ${base - 15}`}
        fill="none"
        stroke={SOFT_D}
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.7"
      />
      {/* 尺 */}
      <line x1="30" y1={base} x2="332" y2={base} stroke={INK_D} strokeWidth="1.1" />
      {[1.96, 2.0, 2.04, 2.08].map((n) => (
        <line key={n} x1={X(n)} y1={base - 5} x2={X(n)} y2={base + 5} stroke={SOFT_D} strokeWidth="1" />
      ))}
      {/* 平方 2.00 */}
      <line x1={square} y1="55" x2={square} y2={base} stroke={SOFT_D} strokeWidth="1" strokeDasharray="4 3" />
      <text x={square} y="138" textAnchor="middle" style={numSoftD} fontSize="13.5">
        平方 2.00
      </text>
      {/* 斥力 2.06 */}
      <circle cx={repel} cy={base} r="5.2" fill={INK_D} stroke={INK_D} strokeWidth="1" />
      <text x={repel} y="116" textAnchor="middle" style={numD} fontSize="14.5">
        斥力实测 2.06
      </text>
      {/* 吸力 略小于 2 */}
      <circle cx={attract} cy={base} r="5.2" fill="none" stroke={SOFT_D} strokeWidth="1.6" />
      <text x={attract + 8} y="116" textAnchor="middle" style={txtSoftD} fontSize="12.5">
        吸力（据说）&lt; 2
      </text>
    </svg>
  )
}

/* 电摆 · 周期与距离：实测 3 : 6.15 : 9，对照正比 3 : 6 : 8 */
export function PendulumBars() {
  const base = 114
  const unit = 7.0
  const items = [
    { r: '3', t: '3', tv: 3, ev: 3, x: 60 },
    { r: '6', t: '6.15', tv: 6.15, ev: 6, x: 165 },
    { r: '8', t: '9', tv: 9, ev: 8, x: 270 },
  ]
  return (
    <svg viewBox="0 0 360 158" className="cx-fig cx-fig--chart" aria-hidden="true">
      <text x="34" y="17" style={txtSoftD} fontSize="13">
        实测周期 T（化到 r = 3 时等于 3）
      </text>
      <line x1="34" y1="34" x2="52" y2="34" stroke={SOFT_D} strokeWidth="1" strokeDasharray="4 3" />
      <text x="58" y="38" style={txtSoftD} fontSize="12.5">
        虚线：若 T ∝ r，应为 3 : 6 : 8
      </text>
      <line x1="34" y1={base} x2="326" y2={base} stroke={INK_D} strokeWidth="1" />
      {items.map((it) => {
        const h = it.tv * unit
        const eh = it.ev * unit
        return (
          <g key={it.r}>
            <rect x={it.x} y={base - h} width="42" height={h} fill="rgba(214,182,118,0.26)" stroke={INK_D} strokeWidth="1.1" />
            <line x1={it.x - 6} y1={base - eh} x2={it.x + 48} y2={base - eh} stroke={SOFT_D} strokeWidth="1" strokeDasharray="4 3" />
            <text x={it.x + 21} y={base - h - 7} textAnchor="middle" style={numD} fontSize="16">
              {it.t}
            </text>
            <text x={it.x + 21} y={base + 19} textAnchor="middle" style={numSoftD} fontSize="13.5">
              r = {it.r}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/* 卡文迪什 · 示零法的逻辑：偏一点，内球就该带电；实测不带电 */
export function ZeroFig() {
  return (
    <svg viewBox="0 0 360 146" className="cx-fig cx-fig--zero" aria-hidden="true">
      {/* 左：若正好平方反比 */}
      <rect x="8" y="10" width="160" height="102" rx="5" fill="rgba(214,182,118,0.08)" stroke={SOFT_D} strokeWidth="1" />
      <text x="88" y="34" textAnchor="middle" style={numD} fontSize="14.5">
        若 n = 2
      </text>
      <text x="88" y="60" textAnchor="middle" style={txtD} fontSize="13">
        壳内各方向的力两两抵消
      </text>
      <line x1="88" y1="68" x2="88" y2="80" stroke={SOFT_D} strokeWidth="1" />
      <path d="M 88 84 l -4 -7 h 8 Z" fill={SOFT_D} />
      <text x="88" y="101" textAnchor="middle" style={txtD} fontSize="13.5">
        内球不带电
      </text>
      {/* 右：若偏离平方反比 */}
      <rect x="192" y="10" width="160" height="102" rx="5" fill="rgba(9,21,36,0.5)" stroke={SOFT_D} strokeWidth="1" strokeDasharray="4 3" />
      <text x="272" y="34" textAnchor="middle" style={numD} fontSize="14.5">
        若 n = 2 + δ
      </text>
      <text x="272" y="60" textAnchor="middle" style={txtD} fontSize="13">
        抵消不再完全
      </text>
      <line x1="272" y1="68" x2="272" y2="80" stroke={SOFT_D} strokeWidth="1" />
      <path d="M 272 84 l -4 -7 h 8 Z" fill={SOFT_D} />
      <text x="272" y="101" textAnchor="middle" style={txtD} fontSize="13.5">
        内球会带一点电
      </text>
      {/* 实测 */}
      <text x="180" y="136" textAnchor="middle" style={numD} fontSize="14">
        实测：内球每次都不带电　⇒　|δ| ≤ 0.02
      </text>
    </svg>
  )
}
