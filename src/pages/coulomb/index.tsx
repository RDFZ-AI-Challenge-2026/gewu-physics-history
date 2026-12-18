import { useCallback, useEffect, useRef, useState } from 'react'
import { STAGES } from './data'
import { drawPh, type Rec } from './scenes'
import { EraView, ExplainView, HistoryView, TestView } from './StageViews'
import { GraphView, QView, TorsionView } from './SimViews'
import { TheatreView } from './TheatreView'
import './coulomb.css'

const NP = 30

function markDone() {
  try {
    const p = JSON.parse(localStorage.getItem('gewu-progress') || '{}')
    p.dian04 = true
    localStorage.setItem('gewu-progress', JSON.stringify(p))
  } catch {
    /* 隐私模式忽略 */
  }
}

/** 第 2 屏的现象动画 */
function PhenomenonCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const c = cv?.getContext('2d')
    if (!cv || !c) return
    let raf = 0
    const loop = () => {
      drawPh(c, (performance.now() / 1000) % 3.2)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} width={720} height={300} />
}

interface LogItem { stage: number; view: string; method: string }

/**
 * 电 04 · 库仑定律
 * 30 屏：封面 / 现象 / 提问 / 五站×四步（4–23）/ 扭秤 / 归纳一 / 归纳二 / 公式 / 剧场 / 来源 / 报告
 * 模型点评走后端，浏览器不再有 Key，也没有设置面板。
 */
export default function CoulombDeck() {
  const [page, setPage] = useState(1)
  const [question, setQuestion] = useState('')
  const [expl, setExpl] = useState<Record<number, string>>({})
  const [log, setLog] = useState<LogItem[]>([])
  const [g1, setG1] = useState('')
  const [g2, setG2] = useState('')
  const [records, setRecords] = useState<Rec[]>([])
  const [concl, setConcl] = useState('')
  const [report, setReport] = useState('')
  const [copyText, setCopyText] = useState('📋 复制报告')

  const go = useCallback((n: number) => {
    setPage(Math.max(1, Math.min(NP, n)))
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT')) return
      if (e.key === 'ArrowRight') go(page + 1)
      if (e.key === 'ArrowLeft') go(page - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, go])

  const buildReport = () => {
    const L: string[] = []
    L.push('════ 实验报告 · 库仑定律 ════')
    L.push('课程：格物 · 重走物理学史（电 04）')
    L.push('日期：' + new Date().toLocaleDateString('zh-CN'))
    L.push('')
    L.push('【一、我的提问】'); L.push(question.trim() || '（未填写）'); L.push('')
    L.push('【二、五站解释与检验】')
    if (log.length) {
      log.forEach((e, i) => {
        L.push(`${i + 1}. ${STAGES[e.stage].y}：我的解释——${e.view.slice(0, 30)}${e.view.length > 30 ? '…' : ''}；检验——${e.method}`)
      })
    } else {
      L.push('（未记录）')
    }
    L.push('')
    L.push('【三、实验记录】')
    if (records.length) {
      L.push('r（格）   q    F（格）')
      records.forEach((rc) => L.push(String(rc.r).padEnd(8) + String(rc.q).padEnd(5) + rc.F))
    } else {
      L.push('（未记录数据）')
    }
    L.push('')
    L.push('【四、归纳一：F 与 r】'); L.push(g1.trim() || '（未填写）'); L.push('')
    L.push('【五、归纳二：F 与电量】'); L.push(g2.trim() || '（未填写）'); L.push('')
    L.push('【六、结论与反思】'); L.push(concl.trim() || '（未填写）'); L.push('')
    L.push('【七、最终结论（库仑定律）】')
    L.push('F = k·q₁q₂/r²；与 r² 成反比、与电量乘积成正比。')
    L.push('')
    L.push('【来源】Coulomb 1785；du Fay 1733；Franklin 1751；Priestley 1767；Robison（1801 发表）；Maxwell 编 Cavendish 文集 1879；Heilbron 1979；Feynman 讲义卷二；郭奕玲/沈慧君《物理学史》；Whittaker 1910；Gilbert《De Magnete》1600。')
    setReport(L.join('\n'))
    markDone()
  }

  const copy = () => {
    if (!report) return
    if (navigator.clipboard) {
      navigator.clipboard.writeText(report).then(() => {
        setCopyText('✓ 已复制')
        window.setTimeout(() => setCopyText('📋 复制报告'), 1500)
      })
    } else {
      const ta = document.createElement('textarea')
      ta.value = report
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
  }

  const download = () => {
    if (!report) return
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = '实验报告-库仑定律.txt'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  /* ── 各屏 ─────────────────────────────────────── */
  const renderStagePage = () => {
    const idx = Math.floor((page - 4) / 4)
    const step = (page - 4) % 4
    const base = 4 + idx * 4
    if (step === 0) return <EraView i={idx} onNext={() => go(base + 1)} />
    if (step === 1) {
      return (
        <ExplainView
          i={idx}
          value={expl[idx] || ''}
          onChange={(v) => setExpl((m) => ({ ...m, [idx]: v }))}
          onNext={() => go(base + 2)}
        />
      )
    }
    if (step === 2) {
      return (
        <TestView
          i={idx}
          expl={expl[idx] || ''}
          onRecord={(method) => {
            setLog((prev) => [...prev.filter((x) => x.stage !== idx), { stage: idx, view: expl[idx] || '', method }])
          }}
          onNext={() => go(base + 3)}
        />
      )
    }
    return <HistoryView i={idx} isLast={idx === STAGES.length - 1} onNext={() => go(idx < STAGES.length - 1 ? base + 4 : 24)} />
  }

  const renderPage = () => {
    if (page === 1) {
      return (
        <div className="inner">
          <div className="tag">电 · 04 · 初高中</div>
          <h1><b>库仑定律</b></h1>
          <p style={{ color: 'var(--sub)', marginTop: 14 }}>
            从公元前 600 年的琥珀，到 1785 年的扭秤。五个时代，每站四步：<b>看时代 → 亮出你的解释 → 设计你的检验 → 翻开历史对答案</b>。
          </p>
          <p style={{ color: 'var(--sub)' }}>
            每一步回应你的，是一位"只属于那个时代"的同行——他不知道未来，只会用当年的知识追问你。
          </p>
          <p className="muted">模型由部署者统一配置；未接入时，离线引导会接棒，但真 AI 的追问更刁钻。</p>
        </div>
      )
    }

    if (page === 2) {
      return (
        <div className="inner">
          <div className="tag">现象 · 一切的起点</div>
          <h2>吸引，又排斥</h2>
          <PhenomenonCanvas />
          <p style={{ marginTop: 16 }}>
            带电棒靠近悬挂的软木球，球被<b>吸引</b>过来；可一旦碰上，球立刻<b>弹开</b>，再不肯回来。
          </p>
          <p>这两个动作，会不会是<b>同一种力</b>的两副面孔？带着这个问题，回到公元前 600 年。</p>
          <div className="center"><button className="btn" onClick={() => go(3)}>出发 →</button></div>
        </div>
      )
    }

    if (page === 3) {
      return (
        <div className="inner">
          <div className="tag">提问</div>
          <h2>出发前，留下你的问题</h2>
          <p>只写一个你现在最想问的问题。它会陪着你走完整个旅程，最后进你的实验报告。</p>
          <textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="写下你的问题……" />
          <div className="center">
            <button className="btn" onClick={() => go(4)}>带着问题出发 →</button>
          </div>
        </div>
      )
    }

    if (page >= 4 && page <= 23) return renderStagePage()

    if (page === 24) return <TorsionView records={records} onRecords={setRecords} />
    if (page === 25) return <GraphView records={records} value={g1} onChange={setG1} />
    if (page === 26) return <QView value={g2} onChange={setG2} />

    if (page === 27) {
      return (
        <div className="inner">
          <div className="tag">公式</div>
          <h2>185 年，收束成一行字</h2>
          <div className="formula">
            F = k ·
            <span className="frac"><span className="top">q₁ · q₂</span><span>r²</span></span>
          </div>
          <p>静电力与<b>电量乘积成正比</b>，与<b>距离平方成反比</b>——库仑定律。k ≈ 9×10⁹ N·m²/C²，电量的单位就叫<b>库仑（C）</b>。</p>
          <p className="muted">适用条件：真空中的点电荷——带电体大小远小于距离时才能看作"点"。</p>
          <p>回看你五站的解释与检验设计：哪一个瞬间，你觉得"要是我活在当年，也会这么想"？</p>
        </div>
      )
    }

    if (page === 28) return <TheatreView onEnd={() => { /* 剧场结束不写进度，报告生成时才写 */ }} />

    if (page === 29) {
      return (
        <div className="inner">
          <div className="tag">来源</div>
          <h2>本关知识点的出处</h2>
          <div className="src"><div className="t">① 泰勒斯琥珀记载、吉尔伯特《论磁》与验电器、"electricus"命名</div>
            <div className="d">亚里士多德《论灵魂》（转述泰勒斯）；W. Gilbert, De Magnete, 1600；郭奕玲、沈慧君《物理学史》（第 2 版），清华大学出版社，2005。</div></div>
          <div className="src"><div className="t">② 杜菲"两种电"（1733）、莱顿瓶（1745-46）、诺莱 180 修士实验（1746）与"射流说"、富兰克林"单流体"</div>
            <div className="d">C. F. du Fay, 皇家科学院备忘录, 1733；B. Franklin, Experiments and Observations on Electricity, 1751；J. L. Heilbron, Electricity in the 17th and 18th Centuries, 1979。</div></div>
          <div className="src"><div className="t">③ 富兰克林杯中观察（1755）、普里斯特利猜想（1767）</div>
            <div className="d">J. Priestley, The History and Present State of Electricity, 伦敦, 1767。</div></div>
          <div className="src"><div className="t">④ 罗比逊 1/r^2.06 测量（1769）与卡文迪许同心球实验（约 1772，未发表）</div>
            <div className="d">J. Robison（1801 年《大英百科全书》补编）；J. C. Maxwell（编）, The Electrical Researches of Henry Cavendish, 剑桥, 1879。</div></div>
          <div className="src"><div className="t">⑤ 库仑扭秤原始数据（距离 36:18:9 与扭角 36°:18°:9°）、漏电处理、电摆法</div>
            <div className="d">C. A. de Coulomb, Premier &amp; Second Mémoire sur l'Électricité, 科学院院刊, 1785；Feynman《物理学讲义》卷二第 5 章；人教社《物理》必修第三册。</div></div>
        </div>
      )
    }

    /* page 30 · 报告 */
    return (
      <div className="inner">
        <div className="tag">实验报告</div>
        <h2>你的实验报告</h2>
        <p>系统已汇总你的提问、五次解释、五次检验设计与数据。补上"结论与反思"即可导出。</p>
        <textarea
          value={concl}
          onChange={(e) => setConcl(e.target.value)}
          placeholder="结论与反思：对照库仑当年的做法，你差的是仪器、时间，还是运气？"
        />
        <div className="center"><button className="btn" onClick={buildReport}>生成报告</button></div>
        {report && (
          <>
            <pre id="reportOut" style={{ marginTop: 16 }}>{report}</pre>
            <div className="center" style={{ marginTop: 14 }}>
              <button className="btn ghost" onClick={copy}>{copyText}</button>
              <button className="btn ghost" onClick={download} style={{ marginLeft: 10 }}>⬇ 下载 .txt</button>
            </div>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="co-deck">
      {/* 老师要求：从首页进来的关，必须能原路返回 */}
      <a className="co-back" href="../index.html">← 返回发现之路</a>
      <section className="page">{renderPage()}</section>
      <div className="pagenav">
        <button disabled={page === 1} onClick={() => go(page - 1)}>← 上一页</button>
        <span id="pnum">{page} / {NP}</span>
        <button className="primary" disabled={page === NP} onClick={() => go(page + 1)}>下一页 →</button>
      </div>
    </div>
  )
}
