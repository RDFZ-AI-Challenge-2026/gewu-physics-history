import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  CARDS,
  FLOORS,
  LINEUP,
  MATCH_LEFT,
  MATCH_RIGHT,
  PAGES,
  PEOPLE,
  STATIONS,
  STEPS,
  type ExpoPage,
  type Page,
  type SheetPage,
  type TableData,
} from './data'
import { isVideoUrl, slotUrl } from './media'
import { SCENES } from './scenes'
import { StageCanvas } from './StageCanvas'
import { CardFig, ChartLoglog, ExponentFig, PendulumBars, TorsionBars, ZeroFig } from './figs'
import './story.css'

/* ── 行内小格式：**粗体** 与 `公式` ─────── */
function rich(text: string): ReactNode {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('**')) out.push(<b key={k++}>{tok.slice(2, -2)}</b>)
    else out.push(<code key={k++}>{tok.slice(1, -1)}</code>)
    last = m.index + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/* ── 肖像（豆包图画好后自动替换；没有就用占位框） ── */
function Portrait({ id, caption }: { id: string; caption?: boolean }) {
  const url = slotUrl(`p-${id}`)
  if (url) return <img className="cx-portrait" src={url} alt="" />
  const p = PEOPLE[id]
  const initial = (p?.en || '?').trim().charAt(0)
  return (
    <div className="cx-portrait cx-portrait--ph">
      <span className="cx-portrait-initial">{initial}</span>
      {caption ? <span className="cx-portrait-cap">画像待补</span> : null}
    </div>
  )
}

function StepBar({ steps }: { steps: string[] }) {
  return (
    <div className="cx-steps" aria-label="研究步骤">
      {STEPS.map((s) => (
        <span key={s} className={`cx-step${steps.includes(s) ? ' on' : ''}`}>
          {s}
        </span>
      ))}
    </div>
  )
}

/* ── 步骤：方框流程（动作 + 这一步为了什么） ── */
function splitStep(text: string): { act: string; goal: string } {
  const m = /\*\*([^*]+)\*\*/.exec(text)
  if (!m) return { act: text, goal: '' }
  const pre = text.slice(0, m.index).replace(/[—–-]+\s*$/, '')
  const post = text.slice(m.index + m[0].length)
  return { act: pre + post, goal: m[1] }
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="cx-flow" aria-label="实验步骤">
      {steps.map((st, k) => {
        const { act, goal } = splitStep(st)
        return (
          <div className="cx-flow-step" key={k}>
            <span className="cx-flow-n" aria-hidden="true">
              {k + 1}
            </span>
            <div className="cx-flow-box">
              <p className="cx-flow-act">{rich(act)}</p>
              {goal ? <p className="cx-flow-goal">{rich(goal)}</p> : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ── 结果方框：现象的落点（小球 → 不带电） ── */
function Verdicts({ page }: { page: ExpoPage }) {
  if (!page.verdict || page.verdict.length === 0) return null
  return (
    <div className="cx-verdict-wrap">
      <b className="cx-blockhead">实验现象</b>
      {page.phenomenon ? <p className="cx-verdict-text">{rich(page.phenomenon)}</p> : null}
      <div className="cx-verdicts">
        {page.verdict.map((v, k) => (
          <div className="cx-verdict" key={k}>
            <span className="cx-verdict-k">{v.k}</span>
            <span className="cx-verdict-v">{v.v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 两格对比方框（两条路 / 换仪器） ── */
function Compare({ items }: { items: NonNullable<ExpoPage['compare']> }) {
  return (
    <div className="cx-compare">
      {items.map((it, k) => (
        <div className={`cx-compare-col${it.pick ? ' pick' : ''}`} key={k}>
          <div className="cx-compare-tag">{it.tag}</div>
          <div className="cx-compare-text">{rich(it.text)}</div>
          {it.mark ? <div className="cx-compare-mark">{it.mark}</div> : null}
        </div>
      ))}
    </div>
  )
}

/* ── 竖排流程方框（推断链） ── */
function Chain({ items }: { items: NonNullable<ExpoPage['chain']> }) {
  return (
    <div className="cx-chain">
      {items.map((it, k) => (
        <div className="cx-chain-row" key={k}>
          <div className="cx-chain-box">
            <span className="cx-chain-tag">{it.tag}</span>
            <span className="cx-chain-text">{rich(it.text)}</span>
          </div>
          {k < items.length - 1 ? <i className="cx-chain-link" aria-hidden="true" /> : null}
        </div>
      ))}
    </div>
  )
}

function Ledger({ tab }: { tab: TableData }) {
  return (
    <div className="cx-ledger">
      <table className="cx-table">
        <thead>
          <tr>
            <th />
            {tab.head.map((h, k) => (
              <th key={k}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tab.rows.map((r, k) => (
            <tr key={k} className={r.accent ? 'accent' : undefined}>
              <td className="cx-table-label">{r.label}</td>
              {r.cells.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {tab.caption ? <p className="cx-tabcap">{tab.caption}</p> : null}
    </div>
  )
}

/* ── 时间轴（十一站） ─────────────────── */
function TimeAxis({ station }: { station: number }) {
  return (
    <aside className="cx-axis" aria-hidden="true">
      <div className="cx-axis-line" />
      <div className="cx-axis-marker" style={{ top: `${station * 36 + 18}px` }} />
      {STATIONS.map((s, k) => (
        <div key={k} className={`cx-axis-item${k === station ? ' on' : ''}${k < station ? ' past' : ''}`}>
          <span className="cx-axis-year">{s.year}</span>
          <span className="cx-axis-name">{s.name}</span>
        </div>
      ))}
    </aside>
  )
}

/* ── 建楼 ─────────────────────────────── */
function BuildingChip({ n, open, onClick }: { n: number; open: boolean; onClick: () => void }) {
  return (
    <button className={`cx-building${open ? ' open' : ''}`} onClick={onClick} type="button" aria-label="看已砌的楼层">
      <span className="cx-tower" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <i key={k} className={k < n ? 'on' : ''} />
        ))}
      </span>
      <span className="cx-building-txt">已砌 {n} 层</span>
    </button>
  )
}

function FloorsPanel({ n, onClose }: { n: number; onClose: () => void }) {
  return (
    <div className="cx-floors" role="dialog" aria-label="已砌的楼层">
      <div className="cx-floors-head">
        <span>这一座楼</span>
        <button type="button" onClick={onClose} aria-label="关闭">
          ✕
        </button>
      </div>
      <ol>
        {FLOORS.slice()
          .reverse()
          .map((f) => (
            <li key={f.n} className={f.n <= n ? 'on' : undefined}>
              <span className="cx-floor-n">{f.n}F</span>
              <span className="cx-floor-txt">{f.n <= n ? `${f.who}｜${f.text}` : '—'}</span>
            </li>
          ))}
      </ol>
    </div>
  )
}

/* ── 滑出的纸卡 ───────────────────────── */
function ToolBtn({ id, ink, onCard }: { id: string; ink?: boolean; onCard: (id: string) => void }) {
  const c = CARDS[id]
  return (
    <button type="button" className={`cx-tool${ink ? ' cx-tool--ink' : ''}`} onClick={() => onCard(id)}>
      <span className="cx-tool-head">
        {c.kind === 'deriv' ? '推导' : '旁记'}
        <span className="cx-tool-arrow">▸</span>
      </span>
      {c.hint ? <span className="cx-tool-hint">{c.hint}</span> : null}
    </button>
  )
}

function Drawer({ id, onClose }: { id: string; onClose: () => void }) {
  const card = CARDS[id]
  return (
    <>
      <div className="cx-drawer-mask" onClick={onClose} />
      <aside className="cx-drawer" role="dialog" aria-label={card.title}>
        <div className="cx-drawer-head">
          <span className="cx-drawer-kind">{card.kind === 'deriv' ? '推导' : '旁记'}</span>
          <button className="cx-drawer-close" onClick={onClose} type="button">
            收起 ✕
          </button>
        </div>
        <h3 className="cx-drawer-title">{card.title}</h3>
        {card.kind === 'deriv' ? (
          <>
            <div className="cx-drawer-fig">
              <CardFig id={card.id} />
            </div>
            <ol className="cx-drawer-steps">
              {card.lines.map((l, k) => (
                <li key={k} style={{ '--d': `${0.06 * k + 0.08}s` } as CSSProperties}>
                  {rich(l)}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="cx-drawer-body">
            {card.lines.map((l, k) => (
              <p key={k} style={{ '--d': `${0.06 * k + 0.08}s` } as CSSProperties}>
                {rich(l)}
              </p>
            ))}
          </div>
        )}
        {card.foot ? <div className="cx-drawer-foot">{card.foot}</div> : null}
      </aside>
    </>
  )
}

/* ── 各页 ─────────────────────────────── */
function Cover({ onEnter }: { onEnter: () => void }) {
  const cover = slotUrl('s-cover')
  return (
    <div className="cx-page cx-cover">
      <div className="cx-stage">
        {cover ? <img className="cx-media cx-media--cover" src={cover} alt="" /> : <StageCanvas scene={SCENES.cover} />}
      </div>
      <div className="cx-veil cx-veil--cover" />
      <div className="cx-cover-box">
        <h1 className="cx-cover-title">库仑定律</h1>
        <button className="cx-enter" onClick={onEnter} type="button">
          进去看看 <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}

function Intro() {
  return (
    <div className="cx-page">
      <div className="cx-stage">
        <StageCanvas scene={SCENES.intro} />
      </div>
      <div className="cx-veil" />
      <div className="cx-intro">
        <div className="cx-kicker">序</div>
        <p className="cx-lead cx-intro-lead">同号的两只小球，一靠近就互相推开；换成异号，它们又掉头吸到一块儿。</p>
        <p className="cx-intro-sub">1733 年，杜菲分清了这两种电：同性相斥，异性相吸。</p>
        <p className="cx-intro-q">那离远一点呢？远一倍，力还剩多少——一半？三分之一？还是只剩四分之一？</p>
      </div>
    </div>
  )
}

const DAILY_ITEMS = [
  { slot: 'daily-1', cap: '梳头，头发被梳子吸得飘起来' },
  { slot: 'daily-2', cap: '脱毛衣，噼啪冒出小火花' },
  { slot: 'daily-3', cap: '气球吸起碎纸屑' },
  { slot: 'daily-4', cap: '碰金属门把，被电一下' },
]

function Daily() {
  const media = DAILY_ITEMS.map((it) => ({ ...it, url: slotUrl('v-' + it.slot) || slotUrl('s-' + it.slot) }))
  const allThere = media.every((m) => m.url)
  return (
    <div className="cx-page cx-daily">
      <div className="cx-daily-bg" />
      <div className="cx-daily-in">
        <div className="cx-kicker">先看几件身边的小事</div>
        {allThere ? (
          <>
            <p className="cx-lead cx-daily-lead">这些噼啪、吸住的小事，很多人都碰见过。</p>
            <div className="cx-daily-grid">
              {media.map((m, k) => (
                <figure className="cx-daily-tile" key={m.slot} style={{ '--d': `${0.12 * k + 0.1}s` } as CSSProperties}>
                  <div className="cx-daily-media">
                    {isVideoUrl(m.url!) ? (
                      <video src={m.url} autoPlay muted loop playsInline />
                    ) : (
                      <img src={m.url} alt="" />
                    )}
                  </div>
                  <figcaption>{m.cap}</figcaption>
                </figure>
              ))}
            </div>
            <p className="cx-daily-line">它们都是电：两样东西一摩擦，就带上了电。</p>
          </>
        ) : (
          <>
            <p className="cx-lead cx-daily-lead">这些噼啪、吸住的小事，很多人都碰见过。</p>
            <div className="cx-daily-fallback">
              <StageCanvas scene={SCENES.daily} />
            </div>
            <p className="cx-daily-line">它们都是电：两样东西一摩擦，就带上了电。</p>
          </>
        )}
      </div>
    </div>
  )
}

function SheetPage({ page, onCard }: { page: SheetPage; onCard: (id: string) => void }) {
  const p = PEOPLE[page.person]
  const bg = page.media ? slotUrl(page.media) : undefined
  const tools =
    page.tools && page.tools.length > 0 ? (
      <div className="cx-tools cx-tools--ink">
        {page.tools.map((id) => (
          <ToolBtn key={id} id={id} ink onCard={onCard} />
        ))}
      </div>
    ) : null

  if (bg) {
    // 豆包草稿纸/旧书画面：文字直接写在画面里的纸上
    return (
      <div className={`cx-page cx-sheetpage cx-sheetpage--img cx-sheetpage--${page.variant || 'paper'}`}>
        <div className="cx-sheet-fit">
          <img className="cx-sheet-bgimg" src={bg} alt="" />
          <div className="cx-sheet-blend" />
          <div className="cx-sheet-light" />
          <article className={`cx-sheet-write cx-sheet-write--${page.variant || 'paper'}`}>
            {page.formula ? <div className="cx-sheet-formula">{page.formula}</div> : null}
            {page.lead ? <p className="cx-sheet-lead">{rich(page.lead)}</p> : null}
            <div className="cx-sheet-body">
              {page.body.map((t, k) => (
                <p key={k}>{rich(t)}</p>
              ))}
            </div>
            {page.closing ? <p className="cx-sheet-closing">{rich(page.closing)}</p> : null}
            {page.note ? <p className="cx-sheet-note">{rich(page.note)}</p> : null}
            {tools}
          </article>
        </div>
        <header className="cx-sheet-top">
          <div className="cx-avatar cx-sheet-avatar">
            <Portrait id={p.id} />
          </div>
          <div className="cx-sheet-kicker">{page.kicker}</div>
        </header>
      </div>
    )
  }

  return (
    <div className="cx-page cx-sheetpage">
      <div className="cx-sheet-bg" />
      <article className="cx-sheet">
        <header className="cx-sheet-head">
          <div className="cx-avatar cx-sheet-avatar">
            <Portrait id={p.id} />
          </div>
          <div className="cx-sheet-kicker">{page.kicker}</div>
          {page.formula ? <div className="cx-sheet-formula">{page.formula}</div> : null}
        </header>
        {page.lead ? <p className="cx-sheet-lead">{rich(page.lead)}</p> : null}
        <div className="cx-sheet-body">
          {page.body.map((t, k) => (
            <p key={k}>{rich(t)}</p>
          ))}
        </div>
        {page.closing ? <p className="cx-sheet-closing">{rich(page.closing)}</p> : null}
        {page.note ? <p className="cx-sheet-note">{rich(page.note)}</p> : null}
        {tools}
      </article>
    </div>
  )
}

function Transition({ line, k }: { line?: string; k: number }) {
  return (
    <div className="cx-page cx-trans" key={k}>
      <div className="cx-trans-bg" />
      {line ? <p className="cx-trans-line">{line}</p> : null}
    </div>
  )
}

function PersonPage({ id }: { id: string }) {
  const p = PEOPLE[id]
  return (
    <div className="cx-page cx-person">
      <div className="cx-person-bg" />
      <div className="cx-person-figure">
        <Portrait id={p.id} caption />
      </div>
      <div className="cx-person-info">
        <div className="cx-kicker">{p.tag}</div>
        <h2 className={`cx-person-name${p.zh.length > 9 ? ' cx-person-name--long' : ''}`}>{p.zh}</h2>
        <div className="cx-person-en">{p.en}</div>
        <div className="cx-person-life">{p.life}</div>
        <StepBar steps={p.steps} />
        <ul className="cx-person-items">
          {p.items.map((it, k) => (
            <li key={k} style={{ '--d': `${0.45 + k * 0.12}s` } as CSSProperties}>
              {rich(it)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ExpoView({ page, onCard }: { page: ExpoPage; onCard: (id: string) => void }) {
  const scene = SCENES[page.scene]
  const m = page.media ? slotUrl(page.media) : undefined
  const p = PEOPLE[page.person]
  return (
    <div className="cx-page cx-expo">
      <div className="cx-stage">
        {m ? (
          isVideoUrl(m) ? (
            <video className="cx-media" src={m} autoPlay muted loop playsInline />
          ) : (
            <img className="cx-media" src={m} alt="" />
          )
        ) : (
          <StageCanvas scene={scene} />
        )}
      </div>
      <div className="cx-veil" />

      <header className="cx-head">
        <div className="cx-avatar">
          <Portrait id={p.id} />
        </div>
        <div>
          <div className="cx-kicker">{page.kicker}</div>
          {page.question ? (
            <div className="cx-question">
              {page.questionLabel !== '' ? <b>{page.questionLabel || '要弄清'}</b> : null}
              <span>{page.question}</span>
            </div>
          ) : null}
        </div>
      </header>

      <div className="cx-copy">
        {page.lead ? <p className="cx-lead">{rich(page.lead)}</p> : null}
        {page.compare && page.compare.length > 0 ? <Compare items={page.compare} /> : null}
        {page.leadFormula ? <div className="cx-leadformula">{rich(page.leadFormula)}</div> : null}
        {page.formula ? <div className="cx-formula">{page.formula}</div> : null}
        {page.steps && page.steps.length > 0 ? <Flow steps={page.steps} /> : null}
        {page.verdict && page.verdict.length > 0 ? (
          <Verdicts page={page} />
        ) : page.phenomenon ? (
          <p className="cx-phenom">
            <b>实验现象</b>
            <span>{rich(page.phenomenon)}</span>
          </p>
        ) : null}
        {page.table ? <Ledger tab={page.table} /> : null}
        {page.chart === 'robison' ? (
          <figure className="cx-chartfig">
            <ChartLoglog />
            <figcaption>双对数图（示意）：直线斜率 = −n</figcaption>
          </figure>
        ) : null}
        {page.chart === 'torsion' ? (
          <figure className="cx-chartfig cx-chartfig--bars">
            <TorsionBars />
          </figure>
        ) : null}
        {page.chart2 === 'exponent' ? (
          <figure className="cx-chartfig cx-chartfig--exp">
            <ExponentFig />
          </figure>
        ) : null}
        {page.chart2 === 'pendulum' ? (
          <figure className="cx-chartfig cx-chartfig--pend">
            <PendulumBars />
          </figure>
        ) : null}
        {page.chart2 === 'zero' ? (
          <figure className="cx-chartfig cx-chartfig--zero">
            <ZeroFig />
          </figure>
        ) : null}
        {page.chain && page.chain.length > 0 ? <Chain items={page.chain} /> : null}
        {page.analysis && page.analysis.length > 0 ? (
          <div className="cx-analysis">
            <b>分析与结论</b>
            {page.analysis.map((t, k) => (
              <p key={k}>{rich(t)}</p>
            ))}
          </div>
        ) : null}
        {page.body && page.body.length > 0 ? (
          <div className="cx-body">
            {page.body.map((t, k) => (
              <p key={k}>{rich(t)}</p>
            ))}
          </div>
        ) : null}
        {page.formulaBlock ? <div className="cx-formulablock">{page.formulaBlock}</div> : null}
        {page.after && page.after.length > 0 ? (
          <div className="cx-body cx-body--after">
            {page.after.map((t, k) => (
              <p key={k}>{rich(t)}</p>
            ))}
          </div>
        ) : null}
        {page.keyPoint ? <p className="cx-key">{rich(page.keyPoint)}</p> : null}
        {page.caveat ? (
          <p className="cx-caveat">
            {rich(page.caveat)}
          </p>
        ) : null}
        {page.quote ? (
          <blockquote className="cx-quote">
            <p>{rich('“' + page.quote + '”')}</p>
            {page.quoteSource ? <div className="cx-quote-src">{page.quoteSource}</div> : null}
          </blockquote>
        ) : null}
        {page.closing ? <p className="cx-closing">{rich(page.closing)}</p> : null}
        {page.note ? <p className="cx-note">{rich(page.note)}</p> : null}
        {page.tools && page.tools.length > 0 ? (
          <div className="cx-tools">
            {page.tools.map((id) => (
              <ToolBtn key={id} id={id} onCard={onCard} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function SummaryPage() {
  const bg = slotUrl('s-summary')
  return (
    <div className="cx-page cx-summary">
      <div className="cx-sum-backdrop">
        {bg ? <img className="cx-sum-bgimg" src={bg} alt="" /> : null}
      </div>
      <div className="cx-sum-wrap">
        <div className="cx-kicker">回望</div>
        <h2 className="cx-sum-title">这一章，说到底就两件事</h2>
        <div className="cx-sum-cols">
          <div className="cx-sum-col">
            <h3>类比</h3>
            <p>
              电会不会和引力一样？牛顿的平方反比摆在那儿，爱皮努斯照着比，伯努利照着猜，普利斯特利照着推。没有这个现成的模子，谁都不知道该往哪儿量。
            </p>
          </div>
          <div className="cx-sum-col">
            <h3>实验</h3>
            <p>
              可借来的终归只是猜。罗比逊的转臂、卡文迪什的球壳、库仑的扭秤和电摆，一件件把数敲实；写出来、发出去，别人才认账。
            </p>
          </div>
        </div>
        <p className="cx-sum-total">类比替他们找到了问题，实验替他们把答案钉牢。</p>
        <blockquote className="cx-sum-quote">
          <p>“诚然，电学的发展得益于牛顿力学的启示，得益于类比方法，然而，实验验证的作用无论如何也是不能抹煞的。”</p>
          <div className="cx-quote-src">——书 p.98</div>
        </blockquote>
        <p className="cx-note">书里也提醒：类比有它的局限，往后电磁学里还有不少类比带错路的教训。</p>
        <p className="cx-sum-next">下一段故事，从一只青蛙的腿说起。</p>
      </div>
    </div>
  )
}

function LineupPage() {
  return (
    <div className="cx-paper">
      <div className="cx-paper-in">
        <div className="cx-paper-kicker">尾声 · 人物志</div>
        <h2 className="cx-paper-title">这一夜过去，留下这些人</h2>
        <div className="cx-lineup">
          {LINEUP.map((l, k) => (
            <figure className="cx-card" key={l.id} style={{ '--d': `${0.06 * k}s` } as CSSProperties}>
              <div className="cx-card-img">
                <Portrait id={l.id} caption />
              </div>
              <figcaption>
                <div className="cx-card-name">
                  {l.name}
                  <span>{l.years}</span>
                </div>
                <div className="cx-card-line">{l.line}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

function MatchPage() {
  const [sel, setSel] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [wrong, setWrong] = useState<string | null>(null)
  const [msg, setMsg] = useState('')
  const boxRef = useRef<HTMLDivElement>(null)
  const lRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const rRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [lines, setLines] = useState<{ id: string; x1: number; y1: number; x2: number; y2: number }[]>([])

  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => {
      const br = box.getBoundingClientRect()
      const next: { id: string; x1: number; y1: number; x2: number; y2: number }[] = []
      matched.forEach((id) => {
        const l = lRefs.current[id]
        const r = rRefs.current[id]
        if (!l || !r) return
        const lr = l.getBoundingClientRect()
        const rr = r.getBoundingClientRect()
        next.push({
          id,
          x1: lr.right - br.left,
          y1: lr.top + lr.height / 2 - br.top,
          x2: rr.left - br.left,
          y2: rr.top + rr.height / 2 - br.top,
        })
      })
      setLines(next)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [matched])

  const pickLeft = (id: string) => {
    if (matched.includes(id)) return
    setSel(id)
    setMsg('')
  }

  const pickRight = (id: string) => {
    if (matched.includes(id) || wrong) return
    if (!sel) {
      setMsg('先点左边一个人')
      return
    }
    if (sel === id) {
      const next = [...matched, id]
      setMatched(next)
      setSel(null)
      setMsg(next.length === 5 ? '五对全对上了。' : '对上了')
    } else {
      setWrong(id)
      setMsg('不是这个，再看看')
      window.setTimeout(() => setWrong(null), 440)
    }
  }

  const reset = () => {
    setMatched([])
    setSel(null)
    setWrong(null)
    setMsg('')
  }

  return (
    <div className="cx-paper">
      <div className="cx-paper-in">
        <div className="cx-paper-kicker">尾声 · 配对</div>
        <h2 className="cx-paper-title">把人名和他做的事对上号</h2>
        <p className="cx-paper-hint">先点左边一个人，再点右边那件事。</p>

        <div className="cx-match" ref={boxRef}>
          <svg className="cx-match-svg" aria-hidden="true">
            {lines.map((l) => (
              <line key={l.id} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
            ))}
          </svg>
          <div className="cx-match-col">
            {MATCH_LEFT.map((m) => (
              <button
                key={m.id}
                type="button"
                ref={(el) => {
                  lRefs.current[m.id] = el
                }}
                className={`cx-match-item${sel === m.id ? ' sel' : ''}${matched.includes(m.id) ? ' done' : ''}${
                  wrong && sel === m.id ? ' shake' : ''
                }`}
                onClick={() => pickLeft(m.id)}
              >
                {m.name}
                {matched.includes(m.id) ? <i>✓</i> : null}
              </button>
            ))}
          </div>
          <div className="cx-match-col cx-match-col--r">
            {MATCH_RIGHT.map((m) => (
              <button
                key={m.id}
                type="button"
                ref={(el) => {
                  rRefs.current[m.id] = el
                }}
                className={`cx-match-item cx-match-item--r${matched.includes(m.id) ? ' done' : ''}${
                  wrong === m.id ? ' shake' : ''
                }`}
                onClick={() => pickRight(m.id)}
              >
                {m.text}
                {matched.includes(m.id) ? <i>✓</i> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="cx-match-foot">
          <span className="cx-match-msg" role="status">
            {msg}
          </span>
          <button className="cx-paper-btn" type="button" onClick={reset}>
            重新来
          </button>
        </div>
        <p className="cx-paper-micro">不计分，不上传。</p>
      </div>
    </div>
  )
}

function SourcesPage() {
  const [open, setOpen] = useState(false)
  return (
    <div className="cx-paper">
      <div className="cx-paper-in cx-src">
        <div className="cx-paper-kicker">尾声 · 来源</div>
        <h2 className="cx-paper-title">这一页，是从哪里来的</h2>
        <p>
          主教材：《物理学史》（第 2 版，郭奕玲、沈慧君）第 3 章 3.3「库仑定律的发现」，书 p.91–98；3.1、3.2、3.4
          作背景与预告（p.87–91、p.98）。
        </p>
        <p>
          仪器图：书 图 3-13（牛顿球壳证明，p.92）、图 3-14（罗比逊转臂，p.93）、图 3-15（卡文迪什同心球，p.93）、图
          3-17（库仑扭秤，p.96）、图 3-18（电摆，p.97）。
        </p>
        <p>
          一手文献：库仑 1785、1787 两篇论文；普利斯特利《电学的历史和现状及其原始实验》（1767）；牛顿《自然哲学的数学原理》（1687）；高斯《与距离平方成反比的吸引力和推斥力的普遍理论》（1839）。
        </p>
        <p>画像与场景图：由 AI（豆包）按统一的铜版画淡彩风格生成，仅作示意，不作为史料；装置与图表由程序绘制。</p>

        <button className="cx-fold" type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          这一版在试什么 <span>{open ? '▾' : '▸'}</span>
        </button>
        {open ? (
          <ul className="cx-fold-body">
            <li>一关只追一条线：这一关从头到尾只回答“电的力，为什么是平方反比”。</li>
            <li>没有实验台：仪器只作为历史画面出现，不调参数、不记数据。</li>
            <li>字少画面多；人物、旁记、推导卡，想深看的自己点开。</li>
          </ul>
        ) : null}

        <div className="cx-back">
          <a href="../index.html">回首页</a>
        </div>
      </div>
    </div>
  )
}

/* ── 主组件 ───────────────────────────── */
const PAPER_KINDS: Page['kind'][] = ['lineup', 'match', 'sources']

export default function CoulombStory() {
  // 便于核对：在地址后加 #p=12 直接从第 12 页打开（不改变正常从封面进入）
  const [i, setI] = useState(() => {
    const m = /[#&?]p=(\d+)/.exec(window.location.search + window.location.hash)
    return m ? Math.min(Math.max(0, Number(m[1])), PAGES.length - 1) : 0
  })
  const [flip, setFlip] = useState<{ target: number; key: number } | null>(null)
  const flipping = useRef(false)
  const [drawer, setDrawer] = useState<string | null>(null)
  const [axis, setAxis] = useState(-1)
  const [bOpen, setBOpen] = useState(false)

  const page = PAGES[i]

  const flipTo = useCallback((target: number) => {
    if (flipping.current || target < 0 || target >= PAGES.length) return
    flipping.current = true
    setDrawer(null)
    setBOpen(false)
    setFlip({ target, key: Date.now() })
  }, [])

  // 页面翻过去：先盖上来，再换页，再揭开
  useEffect(() => {
    if (!flip) return
    const t1 = window.setTimeout(() => setI(flip.target), 400)
    const t2 = window.setTimeout(() => {
      setFlip(null)
      flipping.current = false
    }, 900)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [flip])

  // 进入页面：换页时重置浮层；过场页自动走完
  useEffect(() => {
    setDrawer(null)
    setBOpen(false)
    if (page.kind === 'transition') {
      setAxis(page.from < 0 ? 0 : page.from)
      const withLine = !!page.line
      const t1 = window.setTimeout(() => setAxis(page.to), withLine ? 2400 : 380)
      const t2 = window.setTimeout(() => flipTo(i + 1), withLine ? 3600 : 1500)
      return () => {
        window.clearTimeout(t1)
        window.clearTimeout(t2)
      }
    }
    if ('station' in page) setAxis(page.station)
    else if (page.kind === 'summary') setAxis(10)
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawer(null)
      if (drawer || flipping.current) return
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const goNext = useCallback(() => {
    if (flipping.current || drawer) return
    if (i + 1 < PAGES.length) flipTo(i + 1)
  }, [i, drawer, flipTo])

  const goPrev = useCallback(() => {
    if (flipping.current || i === 0) return
    let t = i - 1
    while (t > 0 && PAGES[t].kind === 'transition') t--
    flipTo(t)
  }, [i, flipTo])

  const floorsNow = useMemo(() => {
    let n = 0
    for (let k = 0; k <= i; k++) {
      const p = PAGES[k]
      if ((p.kind === 'expo' || p.kind === 'sheet') && p.floor) n = Math.max(n, p.floor)
    }
    return n
  }, [i])

  const onPaper = PAPER_KINDS.includes(page.kind)
  const showAxis = !onPaper && page.kind !== 'cover' && page.kind !== 'intro' && page.kind !== 'daily'
  const showNav = page.kind !== 'cover' && page.kind !== 'transition'
  const isLast = i === PAGES.length - 1

  let body: ReactNode
  switch (page.kind) {
    case 'cover':
      body = <Cover onEnter={goNext} />
      break
    case 'daily':
      body = <Daily />
      break
    case 'intro':
      body = <Intro />
      break
    case 'sheet':
      body = <SheetPage page={page} onCard={(id) => setDrawer(id)} />
      break
    case 'transition':
      body = <Transition line={page.line} k={i} />
      break
    case 'person':
      body = <PersonPage id={page.person} />
      break
    case 'expo':
      body = <ExpoView page={page} onCard={(id) => setDrawer(id)} />
      break
    case 'summary':
      body = <SummaryPage />
      break
    case 'lineup':
      body = <LineupPage />
      break
    case 'match':
      body = <MatchPage />
      break
    default:
      body = <SourcesPage />
  }

  return (
    <div className={`cx-root${drawer ? ' cx-has-drawer' : ''}${onPaper ? ' cx-on-paper' : ''}`}>
      <div className="cx-pagestage" key={i}>
        {body}
      </div>

      {showAxis ? <TimeAxis station={axis} /> : null}
      {showAxis ? (
        <BuildingChip n={floorsNow} open={bOpen} onClick={() => setBOpen((v) => !v)} />
      ) : null}
      {bOpen && showAxis ? <FloorsPanel n={floorsNow} onClose={() => setBOpen(false)} /> : null}

      {showNav ? (
        <nav className={`cx-nav${onPaper ? ' cx-nav--paper' : ''}`}>
          {i > 0 ? (
            <button type="button" className="cx-navbtn" onClick={goPrev}>
              ← 上一页
            </button>
          ) : null}
          {!isLast ? (
            <button type="button" className="cx-navbtn cx-navbtn--next" onClick={goNext}>
              下一页 →
            </button>
          ) : null}
        </nav>
      ) : null}

      {drawer ? <Drawer id={drawer} onClose={() => setDrawer(null)} /> : null}
      {flip ? <div className="cx-flip" key={flip.key} /> : null}
    </div>
  )
}
