import { useCallback, useEffect, useState } from 'react'
import Hook from './Hook'
import FollowUp from './FollowUp'
import { PersonCard, PersonIndex } from './people'
import { SurfaceRoll, InclineLab, type SurfRec, type RampRec } from './labs'
import './inertia.css'

const TOTAL = 11
const TOOLS = ['一块斜面', '一个球', '毛巾', '木板', '玻璃板', '一把尺', '一块水平桌面']
const PHET_URL = 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html?locale=zh_CN'

const FALLBACK = {
  vote: '先别管对不对。你说它还在走，是因为"有东西在推动"，还是因为"没什么让它停"？这两种说法，能不能用同一次实验分开？',
  plan: '你打算改哪一个条件？如果换表面的同时，球和释放高度也跟着换了，你的结论还算数吗？',
  conclusion: '你写"越接近原来的高度"。那如果摩擦再小一点、再小一点，这个"接近"有没有尽头？你敢不敢把话说满？',
  ideal: '无摩擦那一条，是你测出来的，还是你推出来的？伽利略当年也做不出这个实验——他凭什么敢下结论？',
  circle: '你说圆周也算惯性。那松手的一瞬间，球应该沿哪条路走？你刚才在斜面上看到的，是哪一种？',
}

export default function InertiaDeck() {
  const [page, setPage] = useState(() => {
    const n = Number(localStorage.getItem('gewu:progress:inertia'))
    return n >= 1 && n <= TOTAL ? n : 1
  })
  const [vote, setVote] = useState('')
  const [reason, setReason] = useState('')
  const [buridan, setBuridan] = useState('')
  const [tools, setTools] = useState<string[]>([])
  const [plan, setPlan] = useState('')
  const [surfRecs, setSurfRecs] = useState<SurfRec[]>([])
  const [rephrase, setRephrase] = useState('')
  const [rampRecs, setRampRecs] = useState<RampRec[]>([])
  const [conclusion, setConclusion] = useState('')
  const [phetTried, setPhetTried] = useState(false)
  const [idealThought, setIdealThought] = useState('')
  const [circle, setCircle] = useState('')
  const [circleWhy, setCircleWhy] = useState('')
  const [review, setReview] = useState('')
  const [report, setReport] = useState('')

  const go = useCallback((n: number) => {
    setPage(Math.max(1, Math.min(TOTAL, n)))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    try { localStorage.setItem('gewu:progress:inertia', String(page)) } catch { /* 隐私模式 */ }
    if (page === TOTAL) {
      try {
        const p = JSON.parse(localStorage.getItem('gewu-progress') || '{}')
        p.li03 = 1
        localStorage.setItem('gewu-progress', JSON.stringify(p))
      } catch { /* 同上 */ }
    }
  }, [page])

  const buildReport = () => {
    const lines = [
      '格物 · 力 03 惯性定律 · 实验报告',
      `日期：${new Date().toLocaleString('zh-CN')}`,
      '',
      '一、我最初的判断',
      `选项：${vote || '（未选）'}`,
      `理由：${reason || '（未写）'}`,
      `布里丹那一问，我认为问倒的是：${buridan || '（未选）'}`,
      '',
      '二、我设计的实验',
      `选用的器材：${tools.length ? tools.join('、') : '（未选）'}`,
      `方案：${plan || '（未写）'}`,
      '',
      '三、只换水平面的材料（同一颗球、同一释放位置）',
      ...(surfRecs.length
        ? surfRecs.map((r, i) => `${i + 1}. ${r.surface}：${r.distance.toFixed(2)} m`)
        : ['（未记录）']),
      '',
      '四、我把问题改成了',
      rephrase || '（未写）',
      '',
      '五、双斜面实验（释放高度始终 100 cm）',
      ...(rampRecs.length
        ? rampRecs.map((r, i) => `${i + 1}. ${r.surface}${r.ideal ? '（理想化）' : ''}，右倾角 ${r.angle}°：${r.result}${r.ratio !== undefined ? `（相当于释放高度的 ${(r.ratio * 100).toFixed(0)}%）` : ''}`)
        : ['（未记录）']),
      '',
      '六、我的结论',
      conclusion || '（未写）',
      '',
      '七、对账与理想实验',
      `在 PhET 里把摩擦调到 0 试过：${phetTried ? '是' : '否'}`,
      `无摩擦那条线，我认为是：${idealThought || '（未写）'}`,
      '',
      '八、圆周是不是惯性运动',
      `我的判断：${circle === 'yes' ? '是' : circle === 'no' ? '不是' : '（未选）'}`,
      `理由：${circleWhy || '（未写）'}`,
      '',
      '九、复盘',
      review || '（未写）',
      '',
      '说明：报告里的数字来自本页实验台（示意模型，用于比较，不作精密测量）；PhET 的数据不进本报告。',
    ]
    return lines.join('\n')
  }

  const copyReport = async () => {
    try { await navigator.clipboard.writeText(report) } catch { /* 剪贴板被禁时手动复制 */ }
  }
  const downloadReport = () => {
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = '力03-惯性定律-实验报告.txt'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="in-deck">
      <div className="wrap">
        <header>
          <a className="back" href="../index.html">← 返回发现之路</a>
          <span className="lv">力 · 03 · 初中</span>
        </header>
        <h1>为什么物体会停下来 <b>/ 惯性定律</b></h1>
        <div className="hero-sub">手不推了，它还在动。这件事，人类想错了两千年。</div>

        {page === 1 && <Hook onNext={() => go(2)} />}

        {page === 2 && (
          <section className="stage show">
            <div className="tag">站队</div>
            <h2>你觉得它为什么还在走？</h2>
            <p className="muted">先选一个，再写一句理由。选错不扣分，后面会被你自己的实验改。</p>
            <div className="opts">
              {[
                ['A', '出手时，手把某种"冲力"交给了壶'],
                ['B', '壶周围的空气在推着它'],
                ['C', '它本来就会保持运动，是冰面在让它慢下来'],
                ['D', '地球在转，带着它一起走'],
              ].map(([k, t]) => (
                <button key={k} className={`opt ${vote === k ? 'sel' : ''}`} onClick={() => setVote(k)}>
                  <b>{k}</b>{t}
                </button>
              ))}
            </div>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)}
              placeholder="用你自己的话说一句：你选它，是因为……" />
            <FollowUp text={`我选 ${vote}。理由：${reason}`} context="惯性定律关，学生刚对冰壶离手后仍滑动的原因站队"
              fallback={FALLBACK.vote} disabled={!vote || reason.trim().length < 4} />
            <div><button className="btn" disabled={!vote || reason.trim().length < 4} onClick={() => go(3)}>带着这个想法去当年看看 →</button></div>
          </section>
        )}

        {page === 3 && (
          <section className="stage show">
            <div className="tag">当事人</div>
            <h2>他也想过，而且答得很干脆</h2>
            <div className="people-row">
              <PersonCard id="aristotle" />
              <PersonCard id="buridan" />
            </div>
            <p>亚里士多德说：运动得有推动者。推的人一停，运动就停。重物下落，是它在回自己的"自然位置"。</p>
            <p>这话跟日常经验完全对得上，所以一信就是两千年。</p>
            <p>到了 14 世纪，布里丹盯住一个漏洞：如果抛出去的球是被空气推着走的，<b>那空气又是被谁推的？</b>他换了个说法——推动者把一种"冲力"交给物体，物体带着它往前走。</p>
            <div className="qline">布里丹这一问，问倒的是哪一种说法？</div>
            <div className="chips">
              <button className={`chip ${buridan === 'A' ? 'sel' : ''}`} onClick={() => setBuridan('A')}>运动必须有推动者</button>
              <button className={`chip ${buridan === 'B' ? 'sel' : ''}`} onClick={() => setBuridan('B')}>物体自己会保持运动</button>
            </div>
            <p className="muted">先记下你的选择，不急着对答案。做完实验再回来看。</p>
            <details className="src-more">
              <summary>这些话的出处</summary>
              <div className="src-card">
                <p>亚里士多德"力一旦去除，运动即停止"：见《物理学史》书 p.13 的转述（本页是现代重述，不是原文）。</p>
                <p>布里丹的磨盘、陀螺和两支标枪的例子：同上书 p.10。</p>
              </div>
            </details>
            <div><button className="btn" disabled={!buridan} onClick={() => go(4)}>换我来做 →</button></div>
          </section>
        )}

        {page === 4 && (
          <section className="stage show">
            <div className="tag">你来做</div>
            <h2>桌上这些，你打算怎么用？</h2>
            <p>球从斜面滚下来，再滚上另一个斜面。你要改什么，才能看出"是什么让它慢下来"？</p>
            <div className="chips">
              {TOOLS.map((t) => (
                <button key={t} className={`chip ${tools.includes(t) ? 'sel' : ''}`}
                  onClick={() => setTools((arr) => arr.includes(t) ? arr.filter((x) => x !== t) : [...arr, t])}>{t}</button>
              ))}
            </div>
            <textarea value={plan} onChange={(e) => setPlan(e.target.value)}
              placeholder="一句话就行：我打算先……再……看……" />
            <FollowUp text={`器材：${tools.join('、')}。方案：${plan}`} context="学生正在设计双斜面实验"
              fallback={FALLBACK.plan} disabled={plan.trim().length < 6} />
            <div><button className="btn" disabled={tools.length < 2 || plan.trim().length < 6} onClick={() => go(5)}>先试试只换一个条件 →</button></div>
          </section>
        )}

        {page === 5 && (
          <section className="stage show">
            <div className="tag">结果</div>
            <h2>同一颗球，换一块表面</h2>
            <p>球、斜面、释放位置都不动，只换水平面的材料。换三种，各记一次。</p>
            <SurfaceRoll records={surfRecs} onRecord={(r) => setSurfRecs((a) => [...a, r])} />
            {surfRecs.length > 0 && (
              <table className="data">
                <thead><tr><th>#</th><th>水平面</th><th>滚动距离</th></tr></thead>
                <tbody>{surfRecs.map((r, i) => <tr key={i}><td>{i + 1}</td><td>{r.surface}</td><td>{r.distance.toFixed(2)} m</td></tr>)}</tbody>
              </table>
            )}
            <div><button className="btn" disabled={surfRecs.length < 2} onClick={() => go(6)}>记完了 →</button></div>
          </section>
        )}

        {page === 6 && (
          <section className="stage show">
            <div className="tag">改问题</div>
            <h2>你刚才测的，其实不是"它为什么动"</h2>
            <p>毛巾上停得快，玻璃上停得慢。球没变，变的是接触面。</p>
            <p>所以值得问的也许不是"什么在推它"，而是<b>"什么在让它停"</b>。如果有一个完全不妨碍它的表面，会怎么样？</p>
            <textarea value={rephrase} onChange={(e) => setRephrase(e.target.value)}
              placeholder="我现在想问的是……" />
            <div><button className="btn" disabled={rephrase.trim().length < 4} onClick={() => go(7)}>写下来，去测 →</button></div>
          </section>
        )}

        {page === 7 && (
          <section className="stage show">
            <div className="tag">真实验</div>
            <h2>双斜面：它还能升回原来的高度吗？</h2>
            <p>左边同一位置松手，释放高度始终是 100 cm。右边换倾角、换表面，看它最高升到哪儿。</p>
            <InclineLab records={rampRecs} onRecord={(r) => setRampRecs((a) => [...a, r])} />
            <p className="muted">建议这样记：同一表面换三个倾角；再换表面；最后勾一次"无摩擦"。</p>
            <div><button className="btn" disabled={rampRecs.length < 3} onClick={() => go(8)}>看我的数据 →</button></div>
          </section>
        )}

        {page === 8 && (
          <section className="stage show">
            <div className="tag">你的数据</div>
            <h2>数字先说话</h2>
            <table className="data">
              <thead><tr><th>#</th><th>表面</th><th>右倾角</th><th>结果</th><th>占释放高度</th></tr></thead>
              <tbody>
                {rampRecs.map((r, i) => (
                  <tr key={i}><td>{i + 1}</td><td>{r.surface}{r.ideal ? '（理想化）' : ''}</td><td>{r.angle}°</td><td>{r.result}</td>
                    <td>{r.ratio !== undefined ? `${(r.ratio * 100).toFixed(0)}%` : '—'}</td></tr>
                ))}
              </tbody>
            </table>
            <p>表面越滑，升得越高；把摩擦想成 0，不管右边是陡是缓，它都回到那条虚线。</p>
            <p>右边放平（0°）那一组，更值得多看一眼。</p>
            <textarea value={conclusion} onChange={(e) => setConclusion(e.target.value)}
              placeholder="把这句话说完：如果没有摩擦，球在水平面上会……" />
            <FollowUp text={`我的数据：${rampRecs.map((r) => `${r.surface}/${r.angle}°/${r.result}`).join('；')}。我的结论：${conclusion}`}
              context="学生刚做完双斜面实验并写结论" fallback={FALLBACK.conclusion}
              disabled={conclusion.trim().length < 6} />
            <div><button className="btn" disabled={conclusion.trim().length < 6} onClick={() => go(9)}>找个别人的模拟对一对 →</button></div>
          </section>
        )}

        {page === 9 && (
          <section className="stage show">
            <div className="tag">对账</div>
            <h2>换一个别人的模拟，看结论还站不站得住</h2>
            <p>下面是 PhET 的《力与运动》。把摩擦调到 0，再推一次箱子。你刚才外推的那句话，在这里也成立吗？</p>
            <div className="phet">
              <iframe src={PHET_URL} title="PhET 力与运动" loading="lazy" />
            </div>
            <p className="muted">
              PhET 只用来对账、换视角，<b>它的数据不进你的报告</b>。打不开就
              <a href="https://phet.colorado.edu/en/simulations/forces-and-motion-basics" target="_blank" rel="noreferrer">在新窗口打开</a>。
            </p>
            <label className="ideal">
              <input type="checkbox" checked={phetTried} onChange={(e) => setPhetTried(e.target.checked)} />
              我把摩擦调到 0 试过了
            </label>
            <textarea value={idealThought} onChange={(e) => setIdealThought(e.target.value)}
              placeholder="无摩擦那条线，是实验做出来的，还是推出来的？说一句你的看法。" />
            <FollowUp text={idealThought} context="学生在分辨理想实验与真实验" fallback={FALLBACK.ideal}
              disabled={idealThought.trim().length < 6} />
            <div><button className="btn" disabled={!phetTried || idealThought.trim().length < 6} onClick={() => go(10)}>去看看当年的人怎么写 →</button></div>
          </section>
        )}

        {page === 10 && (
          <section className="stage show">
            <div className="tag">史料与争议</div>
            <h2>他差一点就说全了</h2>
            <div className="people-row">
              <PersonCard id="galileo" />
              <PersonCard id="descartes" />
              <PersonCard id="newton" />
            </div>
            <p>伽利略在 1632 年《对话》、1638 年《两门新科学》里写过这样的斜面：球总要回到原来的高度；水平面上，它就一直滚下去。</p>
            <p>但他留了一条缝：他认为<b>圆周</b>也可以是惯性运动。地球绕太阳转，在他看来不需要力来维持。</p>
            <p>笛卡儿在 1644 年《哲学原理》里把话说直：保持的是<b>沿直线</b>的运动。1687 年，牛顿在《原理》里把它列为第一定律。</p>
            <details className="src-more">
              <summary>原文与出处</summary>
              <div className="src-card">
                <p>牛顿第一定律（通行中译）："任何物体都保持静止或匀速直线运动状态，除非有外力迫使它改变这种状态。"——《自然哲学的数学原理》第一定律；教材转述见《物理学史》书 p.26–27。</p>
                <p>伽利略的双斜面论述见书 p.11–12（本页为现代重述）；笛卡儿 1644《哲学原理》见书 p.12。</p>
              </div>
            </details>
            <div className="qline">那你来判断：地球绕太阳转，是惯性运动吗？</div>
            <div className="chips">
              <button className={`chip ${circle === 'yes' ? 'sel' : ''}`} onClick={() => setCircle('yes')}>是</button>
              <button className={`chip ${circle === 'no' ? 'sel' : ''}`} onClick={() => setCircle('no')}>不是</button>
            </div>
            <textarea value={circleWhy} onChange={(e) => setCircleWhy(e.target.value)}
              placeholder="一句理由。可以拿你刚才的斜面实验说事。" />
            <FollowUp text={`我认为圆周${circle === 'yes' ? '是' : '不是'}惯性运动。理由：${circleWhy}`}
              context="学生在判断伽利略的圆周惯性说法" fallback={FALLBACK.circle}
              disabled={!circle || circleWhy.trim().length < 4} />
            <div><button className="btn" disabled={!circle || circleWhy.trim().length < 4} onClick={() => go(11)}>复盘，出报告 →</button></div>
          </section>
        )}

        {page === 11 && (
          <section className="stage show">
            <div className="tag">复盘 · 人与来源</div>
            <h2>你走的这段路，他们走了两千年</h2>
            <textarea value={review} onChange={(e) => setReview(e.target.value)}
              placeholder="我原来以为……现在我认为……让我改主意的是……" />
            <div className="labbar">
              <button className="btn" disabled={review.trim().length < 6}
                onClick={() => setReport(buildReport())}>生成报告</button>
              {report && <><button className="mini" onClick={copyReport}>复制</button>
                <button className="mini" onClick={downloadReport}>下载 .txt</button></>}
            </div>
            {report && <pre className="report">{report}</pre>}

            <h3>这一关的人</h3>
            <PersonIndex />
            <h3>来源</h3>
            <ul className="refs">
              <li>主教材：《物理学史》（郭奕玲、沈慧君）第 1 章 1.3「惯性定律的建立」、1.6「牛顿的大综合」，书 p.9–12、p.26–27。</li>
              <li>一手文献：伽利略《两门新科学》英译，<a href="https://archive.org/details/in.ernet.dli.2015.203974" target="_blank" rel="noreferrer">Internet Archive</a>；笛卡儿《哲学原理》（1644）、牛顿《自然哲学的数学原理》（1687），同站可检索。</li>
              <li>对账模拟：<a href="https://phet.colorado.edu/en/simulations/forces-and-motion-basics" target="_blank" rel="noreferrer">PhET · Forces and Motion: Basics</a>（CC BY 4.0，仅作对照，不取数据）。</li>
              <li>画像：Wikimedia Commons 公有领域素材；布里丹无可靠传世画像，笛卡儿画像待补（已标注占位）。</li>
              <li>本页实验台为示意模型：数值用于比较趋势，不作精密测量。</li>
            </ul>
            <div className="next-chapter">
              <span>下一关：力 04 · 行星轨道（筹备中）</span>
              <a className="mini" href="../chapters/index.html?b=mech">回力学板块</a>
            </div>
          </section>
        )}

        <footer>
          <span>格物 GeWu · 力 03 惯性定律</span>
          <span>程序管数字 · 史料管当年 · AI 只接你怎么想</span>
        </footer>
      </div>

      <div className="pagenav">
        <button disabled={page === 1} onClick={() => go(page - 1)}>← 上一页</button>
        <span id="pnum">{page} / {TOTAL}</span>
        <button disabled={page === TOTAL} onClick={() => go(page + 1)}>下一页 →</button>
      </div>
    </div>
  )
}
