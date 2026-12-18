import { useCallback, useEffect, useRef, useState } from 'react'

export type SurfaceKey = 'towel' | 'wood' | 'glass'
export const SURFACES: Record<SurfaceKey, { label: string; mu: number; color: string }> = {
  towel: { label: '毛巾', mu: 0.35, color: '#b08968' },
  wood: { label: '木板', mu: 0.15, color: '#c9a227' },
  glass: { label: '玻璃', mu: 0.06, color: '#7fb3d5' },
}
const G = 9.8
const H = 1 // 释放高度 1 m，读数按 cm 报

function useCanvas(draw: (c: CanvasRenderingContext2D) => void, W = 680, Hh = 300) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const dpr = window.devicePixelRatio || 1
    cv.width = W * dpr
    cv.height = Hh * dpr
    const c = cv.getContext('2d')
    if (!c) return
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw(c)
  })
  return ref
}

function ball(c: CanvasRenderingContext2D, x: number, y: number, r = 12, rot = 0) {
  c.save()
  c.translate(x, y)
  c.fillStyle = '#2f3238'
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill()
  c.strokeStyle = '#f5f5f4'; c.lineWidth = 2
  c.beginPath(); c.moveTo(0, 0)
  c.lineTo(Math.cos(rot) * r * 0.8, Math.sin(rot) * r * 0.8); c.stroke()
  c.restore()
}

/* ── 屏 5：只换水平面的材料 ───────────────────────────── */

export interface SurfRec { surface: string; distance: number }

export function SurfaceRoll({ records, onRecord }: {
  records: SurfRec[]
  onRecord: (r: SurfRec) => void
}) {
  const [surface, setSurface] = useState<SurfaceKey>('wood')
  const [phase, setPhase] = useState<'idle' | 'run' | 'done'>('idle')
  const [pos, setPos] = useState({ x: 70, rot: 0 })
  const [dist, setDist] = useState(0)
  const raf = useRef(0)
  const V0 = 3
  const mu = SURFACES[surface].mu
  const SCALE = 45

  const stop = useCallback(() => cancelAnimationFrame(raf.current), [])
  useEffect(() => stop, [stop])

  const run = () => {
    stop()
    setPhase('run'); setDist(0)
    let s = 0, v = V0, last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      const a = mu * G
      s += v * dt - 0.5 * a * dt * dt
      v -= a * dt
      if (v <= 0) { s = V0 * V0 / (2 * a); v = 0 }
      setPos({ x: 70 + s * SCALE, rot: s / 0.26 })
      setDist(s)
      if (v <= 0 || 70 + s * SCALE > 650) { setPhase('done'); return }
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const ref = useCanvas((c) => {
    c.clearRect(0, 0, 680, 300)
    c.strokeStyle = '#e7e7e9'; c.lineWidth = 1
    c.font = '11px sans-serif'; c.fillStyle = '#8b8b90'
    for (let m = 0; m <= 12; m++) {
      const x = 70 + m * SCALE
      c.beginPath(); c.moveTo(x, 196); c.lineTo(x, 204); c.stroke()
      c.fillText(`${m} m`, x - 8, 220)
    }
    c.strokeStyle = SURFACES[surface].color; c.lineWidth = 6
    c.beginPath(); c.moveTo(60, 200); c.lineTo(650, 200); c.stroke()
    c.fillStyle = '#57534e'; c.font = '12px sans-serif'
    c.fillText(`水平面：${SURFACES[surface].label}`, 70, 250)
    ball(c, pos.x, 186, 12, pos.rot)
    if (phase === 'done') {
      c.fillStyle = '#2f3238'; c.font = '13px sans-serif'
      c.fillText(`滚了 ${dist.toFixed(2)} m`, Math.min(pos.x + 16, 540), 170)
    }
  })

  return (
    <div className="lab">
      <canvas ref={ref} style={{ aspectRatio: '680 / 300' }} />
      <div className="labbar">
        {(Object.keys(SURFACES) as SurfaceKey[]).map((k) => (
          <button key={k} className={`chip ${k === surface ? 'sel' : ''}`} disabled={phase === 'run'}
            onClick={() => { stop(); setSurface(k); setPhase('idle'); setPos({ x: 70, rot: 0 }); setDist(0) }}>
            {SURFACES[k].label}
          </button>
        ))}
        <button className="mini" onClick={run} disabled={phase === 'run'}>
          {phase === 'run' ? '在滚……' : '松手'}
        </button>
        <button className="mini" disabled={phase !== 'done'}
          onClick={() => onRecord({ surface: SURFACES[surface].label, distance: dist })}>
          记录这组
        </button>
      </div>
      <p className="muted">只改水平面的材料。球、斜面、释放位置都不动。已记 {records.length} 组。</p>
    </div>
  )
}

/* ── 屏 7：双斜面 ─────────────────────────────────────── */

export interface RampRec {
  surface: string
  angle: number
  ideal: boolean
  result: string
  ratio?: number
}

export function InclineLab({ records, onRecord }: {
  records: RampRec[]
  onRecord: (r: RampRec) => void
}) {
  const [surface, setSurface] = useState<SurfaceKey>('wood')
  const [angle, setAngle] = useState(30)
  const [ideal, setIdeal] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'run' | 'done'>('idle')
  const [result, setResult] = useState('')
  const [pt, setPt] = useState({ x: 166, y: 90, rot: 0 })
  const raf = useRef(0)
  const stop = useCallback(() => cancelAnimationFrame(raf.current), [])
  useEffect(() => stop, [stop])

  const mu = ideal ? 0 : SURFACES[surface].mu
  const SX = 60, SY = 140
  const BX = 270, BY = 230 // 谷底
  const LX = BX - 2 * Math.cos(Math.PI / 6) * SX, LY = BY - H * SY // 左顶点
  const RAD = (angle * Math.PI) / 180
  const a1 = G * (Math.sin(Math.PI / 6) - mu * Math.cos(Math.PI / 6))
  const v02 = 2 * G * H * (1 - mu / Math.tan(Math.PI / 6))
  const v0 = Math.sqrt(Math.max(v02, 0.01))
  const L1 = Math.hypot(BX - LX, BY - LY)
  const t1 = v0 / a1
  const flat = angle === 0
  const a2 = G * (Math.sin(RAD) + mu * Math.cos(RAD))
  const sMax = flat ? Infinity : v02 / (2 * a2)
  const t2 = flat ? (mu === 0 ? Infinity : v0 / a2) : v0 / a2
  // 让整段路径都画得下：路程长就把水平比例缩小，球一定在画面里到达终点
  const pathLen = flat ? (mu === 0 ? Infinity : v02 / (2 * mu * G)) : sMax
  const drawSX = pathLen === Infinity ? SX : Math.min(SX, 360 / Math.max(pathLen * Math.cos(RAD), 0.001))

  const compute = useCallback((): RampRec => {
    if (flat) {
      if (mu === 0) return { surface: '无摩擦', angle, ideal, result: '不减速，一直滚下去' }
      const d = v02 / (2 * mu * G)
      return { surface: SURFACES[surface].label, angle, ideal, result: `水平滚了 ${d.toFixed(2)} m 后停下` }
    }
    const h = sMax * Math.sin(RAD)
    return {
      surface: ideal ? '无摩擦' : SURFACES[surface].label,
      angle, ideal,
      result: `最高升到 ${(h * 100).toFixed(0)} cm`,
      ratio: h / H,
    }
  }, [flat, mu, angle, ideal, v02, sMax, RAD, surface])

  const run = () => {
    stop()
    setPhase('run'); setResult('')
    const rec = compute()
    const start = performance.now()
    const SPEED = 0.8
    const step = (now: number) => {
      const t = ((now - start) / 1000) * SPEED
      if (t < t1) {
        const s = 0.5 * a1 * t * t
        const k = Math.min(1, (s * SY) / L1)
        setPt({ x: LX + (BX - LX) * k, y: LY + (BY - LY) * k, rot: s * 4 })
      } else {
        const t2r = Math.min(t - t1, t2)
        const s = Math.min(v0 * t2r - 0.5 * a2 * t2r * t2r, sMax)
        const x = BX + s * Math.cos(RAD) * drawSX
        const y = BY - s * Math.sin(RAD) * SY
        setPt({ x: Math.min(x, 648), y, rot: s * 4 })
        const off = pathLen === Infinity && x > 648
        if (s >= sMax || t - t1 >= t2 || off) {
          setPhase('done')
          setResult(rec.result)
          return
        }
      }
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  const reset = (fn: () => void) => { stop(); fn(); setPhase('idle'); setResult(''); setPt({ x: LX, y: LY, rot: 0 }) }

  const ref = useCanvas((c) => {
    c.clearRect(0, 0, 680, 300)
    c.setLineDash([5, 5]); c.strokeStyle = '#c7c7cc'; c.lineWidth = 1
    c.beginPath(); c.moveTo(20, LY); c.lineTo(660, LY); c.stroke(); c.setLineDash([])
    c.fillStyle = '#8b8b90'; c.font = '11px sans-serif'
    c.fillText('释放高度', 24, LY - 8)
    const col = ideal ? '#3056d3' : SURFACES[surface].color
    c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'
    c.beginPath(); c.moveTo(LX, LY); c.lineTo(BX, BY); c.stroke()
    const ex = pathLen === Infinity ? 650 : BX + pathLen * Math.cos(RAD) * drawSX
    const ey = pathLen === Infinity ? BY : BY - pathLen * Math.sin(RAD) * SY
    c.beginPath(); c.moveTo(BX, BY); c.lineTo(Math.min(ex, 650), ey); c.stroke()
    c.fillStyle = '#57534e'; c.font = '12px sans-serif'
    c.fillText(flat ? '右边：水平面' : `右斜面倾角 ${angle}°`, 300, 268)
    c.fillText(ideal ? '无摩擦（理想化）' : `表面：${SURFACES[surface].label}`, 24, 268)
    ball(c, pt.x, pt.y - 12, 12, pt.rot)
    if (result) {
      c.fillStyle = '#2f3238'; c.font = '13px sans-serif'
      c.fillText(result, 300, 60)
    }
  })

  return (
    <div className="lab">
      <canvas ref={ref} style={{ aspectRatio: '680 / 300' }} />
      <div className="labbar">
        {(Object.keys(SURFACES) as SurfaceKey[]).map((k) => (
          <button key={k} className={`chip ${k === surface && !ideal ? 'sel' : ''}`}
            disabled={ideal || phase === 'run'}
            onClick={() => reset(() => setSurface(k))}>{SURFACES[k].label}</button>
        ))}
        <label className="ideal">
          <input type="checkbox" checked={ideal} disabled={phase === 'run'}
            onChange={(e) => reset(() => setIdeal(e.target.checked))} />
          无摩擦（理想化）
        </label>
      </div>
      <div className="labbar">
        <span className="muted">右斜面倾角 {angle}°</span>
        <input type="range" min={0} max={45} step={5} value={angle} disabled={phase === 'run'}
          onChange={(e) => reset(() => setAngle(Number(e.target.value)))} />
        <button className="mini" onClick={run} disabled={phase === 'run'}>
          {phase === 'run' ? '在滚……' : '松手'}
        </button>
        <button className="mini" disabled={phase !== 'done'}
          onClick={() => onRecord(compute())}>记录这组</button>
      </div>
      <p className="muted">
        左边同一位置松手，释放高度始终 100 cm。{ideal ? '无摩擦不是真能做出来的表面，是把摩擦想成 0。' : '想换一个完全没有摩擦的表面，勾上面的理想化。'}
        已记 {records.length} 组。
      </p>
    </div>
  )
}
