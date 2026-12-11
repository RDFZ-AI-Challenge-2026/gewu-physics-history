import { useEffect, useRef, useState } from 'react'
import { TH_SCENES, avatar2, rr } from './scenes'

/** 第 28 屏 · 史料剧场（三幕） */
export function TheatreView({ onEnd }: { onEnd: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef(0)
  const tRef = useRef(0)
  const idxRef = useRef(0)
  const playRef = useRef(false)

  const [idx, setIdx] = useState(0)
  const [line, setLine] = useState('')
  const [ended, setEnded] = useState(false)

  const draw = () => {
    const c = ref.current?.getContext('2d')
    if (!c) return
    const s = TH_SCENES[idxRef.current]
    const t = tRef.current
    c.clearRect(0, 0, 720, 300)
    s.draw(c, t)
    c.fillStyle = s.bg === '#1c2027' ? 'rgba(28,32,39,.9)' : 'rgba(255,255,255,.92)'
    rr(c, 18, 16, 230, 54, 10)
    c.fill()
    avatar2(c, idxRef.current, 48, 43)
    c.fillStyle = s.bg === '#1c2027' ? '#e8eaf0' : '#17181c'
    c.font = '600 13px sans-serif'; c.textAlign = 'left'
    c.fillText(s.name, 76, 38)
    c.fillStyle = s.bg === '#1c2027' ? '#9aa0ae' : '#8b8b90'
    c.font = '11px sans-serif'
    c.fillText(s.meta, 76, 56)
    let text = ''
    s.lines.forEach((l) => { if (t >= l[0]) text = l[1] })
    setLine(text)
  }

  const play = () => {
    playRef.current = true
    cancelAnimationFrame(rafRef.current)
    const loop = () => {
      if (!playRef.current) return
      tRef.current += 1 / 60
      draw()
      if (tRef.current < TH_SCENES[idxRef.current].dur) {
        rafRef.current = requestAnimationFrame(loop)
      } else {
        playRef.current = false
      }
    }
    rafRef.current = requestAnimationFrame(loop)
  }

  useEffect(() => {
    tRef.current = 0
    play()
    return () => {
      playRef.current = false
      cancelAnimationFrame(rafRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const replay = () => { tRef.current = 0; play() }

  const next = () => {
    if (idxRef.current < TH_SCENES.length - 1) {
      idxRef.current += 1
      setIdx(idxRef.current)
      tRef.current = 0
      play()
    } else {
      playRef.current = false
      cancelAnimationFrame(rafRef.current)
      setEnded(true)
      onEnd()
    }
  }

  const curScene = TH_SCENES[idx]

  return (
    <div className="inner">
      <div className="tag">回看历史</div>
      <h2>平方反比，差点与你擦肩而过</h2>
      <div style={{ position: 'relative' }}>
        <canvas ref={ref} width={720} height={300} />
        <div
          className="thSub"
          style={{
            opacity: line ? 1 : 0,
            color: curScene.dark ? '#fff' : '#4a4a4e',
            textShadow: curScene.dark ? '0 1px 6px rgba(0,0,0,.65)' : 'none',
          }}
        >
          {line}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {TH_SCENES.map((_, i) => (
            <i
              key={i}
              style={{
                width: 6, height: 6, borderRadius: '50%',
                background: i === idx ? '#3056d3' : '#e7e7e9',
                display: 'block',
              }}
            />
          ))}
        </div>
        <div>
          <button className="btn ghost mini" onClick={replay}>↺ 重播本幕</button>
          <button className="btn ghost mini" onClick={next} style={{ marginLeft: 8 }}>下一幕 →</button>
        </div>
      </div>
      {ended && (
        <div style={{ marginTop: 18 }}>
          <p>
            <b>值得回味的一笔：</b>卡文迪许的实验比库仑更早、精度更高，但他从不发表。直到 1879 年麦克斯韦整理遗稿，世人才知道。科学不仅要做出来，还要说出来。
          </p>
        </div>
      )}
    </div>
  )
}
