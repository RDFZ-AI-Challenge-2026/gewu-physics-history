import { useCallback, useState } from 'react'
import Scene from './Scene'
import Ask from './Ask'
import Lab from './Lab'
import Guess from './Guess'
import Theatre from './Theatre'
import './friction.css'

const STEP_LABELS = ['现象', '提问', '实验', '猜想', '回看历史']

/**
 * 电 01 · 琥珀之谜（摩擦起电）
 * 五屏流程与原页面一致；跨屏的提问/记录/猜想由这里保管，供最后一屏汇总进报告。
 */
export default function FrictionDeck() {
  const [stage, setStage] = useState(1)
  const [question, setQuestion] = useState('')
  const [note, setNote] = useState('')
  const [guess, setGuess] = useState('')

  const go = useCallback((n: number) => {
    const next = Math.max(1, Math.min(5, n))
    setStage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="fr-deck">
      <div className="wrap">
        <header>
          <a className="back" href="../index.html">← 返回发现之路</a>
          <span className="lv">电 · 01 · 初中</span>
        </header>

        <h1>琥珀之谜 <b>/ 摩擦起电</b></h1>
        <div className="hero-sub">2600 年前的一件怪事，今天轮到你来解释。</div>

        <div className="steps">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1
            const cls = n < stage ? 'stp done' : n === stage ? 'stp on' : 'stp'
            return (
              <span key={label} style={{ display: 'contents' }}>
                {i > 0 && <span className="ln" />}
                <span className={cls}><span className="n">{n}</span>{label}</span>
              </span>
            )
          })}
        </div>

        {stage === 1 && <Scene onNext={() => go(2)} />}
        {stage === 2 && <Ask value={question} onChange={setQuestion} onNext={() => go(3)} />}
        {stage === 3 && <Lab note={note} onNote={setNote} onNext={() => go(4)} />}
        {stage === 4 && <Guess value={guess} onChange={setGuess} onNext={() => go(5)} />}
        {stage === 5 && <Theatre question={question} note={note} guess={guess} />}

        <footer>
          <span>格物 GeWu · 电 01 琥珀之谜</span>
          <span>
            动效改用原生 canvas · 模拟思路参考{' '}
            <a href="https://phet.colorado.edu/" target="_blank" rel="noreferrer">PhET</a>
          </span>
        </footer>
      </div>

      <div className="pagenav">
        <button disabled={stage === 1} onClick={() => go(stage - 1)}>← 上一页</button>
        <span id="pnum">{stage} / 5</span>
        <button disabled={stage === 5} onClick={() => go(stage + 1)}>下一页 →</button>
      </div>
    </div>
  )
}
