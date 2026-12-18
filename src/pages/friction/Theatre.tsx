import { useEffect, useRef, useState } from 'react'
import { clamp, ease, roundRect } from './util'

interface SceneDef {
  name: string
  meta: string
  dur: number
  bg: string
  lines: Array<[number, string]>
  draw: (g: CanvasRenderingContext2D, t: number) => void
}

const SUB = (a: string, b: string, c: string): Array<[number, string]> => [[0, a], [4.5, b], [9.5, c]]

const spark = (g: CanvasRenderingContext2D, x: number, y: number, n: number, color?: string) => {
  g.fillStyle = color || '#3056d3'
  for (let i = 0; i < n * 3; i++) {
    const a = Math.random() * 7
    const d = 4 + Math.random() * 14
    g.beginPath()
    g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.3 + Math.random() * 1.2, 0, 7)
    g.fill()
  }
}

const avatar = (g: CanvasRenderingContext2D, i: number, x: number, y: number) => {
  g.fillStyle = '#2a2b30'
  g.beginPath(); g.arc(x, y, 15, 0, 7)
  g.fillStyle = '#d9c4a5'; g.fill()
  g.fillStyle = '#2a2b30'
  if (i === 0) { g.beginPath(); g.arc(x, y - 4, 14, Math.PI, 0); g.fill() }
  if (i === 1) {
    g.beginPath(); g.arc(x, y - 2, 15, Math.PI * 1.05, Math.PI * 1.95)
    g.beginPath(); g.arc(x - 11, y + 2, 5, 0, 7); g.arc(x + 11, y + 2, 5, 0, 7); g.fill()
  }
  if (i === 2) {
    g.beginPath(); g.ellipse(x, y - 6, 13, 9, 0, Math.PI, 0); g.fill()
    g.fillRect(x - 13, y - 8, 26, 4)
  }
}

const SCENES: SceneDef[] = [
  {
    name: '泰勒斯', meta: '约公元前 600 年 · 米利都（古希腊）', dur: 15, bg: '#f6f6f7',
    lines: SUB(
      '约公元前 600 年，地中海边的希腊城邦米利都。',
      '泰勒斯把琥珀在毛布上摩擦，地上的草屑竟然自己飞了起来、贴在琥珀上。',
      '当时的人相信：琥珀里住着灵魂。这个误会，持续了两千多年。',
    ),
    draw(g, t) {
      g.fillStyle = '#f6f6f7'; g.fillRect(0, 0, 680, 300)
      g.strokeStyle = '#dcdcdf'; g.beginPath(); g.moveTo(40, 262); g.lineTo(640, 262); g.stroke()
      g.strokeStyle = '#c9ccd4'; g.lineWidth = 3
      g.strokeRect(80, 90, 16, 170); g.strokeRect(110, 90, 16, 170)
      g.fillRect(72, 80, 62, 10); g.fillRect(72, 260, 62, 8)
      g.lineWidth = 1
      g.fillStyle = '#2a2b30'
      g.beginPath(); g.arc(300, 120, 26, 0, 7); g.fill()
      g.beginPath(); g.moveTo(272, 150); g.quadraticCurveTo(300, 140, 328, 150)
      g.lineTo(336, 262); g.lineTo(264, 262); g.closePath(); g.fill()
      const rub = Math.sin(t * 4.2) * 16
      roundRect(g, 332, 196 + rub * 0.06, 52, 10, 5); g.fill()
      const ax = 380 + rub, ay = 206
      g.fillStyle = '#b96e35'; roundRect(g, ax, ay - 14, 30, 20, 6); g.fill()
      g.fillStyle = '#8d8d93'; roundRect(g, 352, 210, 84, 12, 3); g.fill()
      for (let i = 0; i < 6; i++) {
        const gx = 470 + (i % 3) * 26, gy = 252 + Math.floor(i / 3) * 8
        const fly = ease(clamp((t - 0.45 - i * 0.02) / 0.35, 0, 1))
        const fx = gx + (ax + 15 - gx) * fly, fy = gy + (ay - 6 - gy) * fly
        g.strokeStyle = '#7d8a5e'; g.lineWidth = 1.6
        g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + 4, fy - 7); g.stroke(); g.lineWidth = 1
      }
      if (t > 0.5) spark(g, ax + 15, ay - 18, 3)
    },
  },
  {
    name: '吉尔伯特', meta: '1600 年 · 伦敦', dur: 15, bg: '#f6f6f7',
    lines: SUB(
      '1600 年，伦敦。宫廷医生吉尔伯特出版了《论磁》。',
      '他试了几十种材料：玻璃、宝石、硫磺、封蜡……摩擦之后，全都有吸引轻物的本领。',
      '他给这种力量起名 electricus——"琥珀般的"。"电"这个词，从此诞生。',
    ),
    draw(g, t) {
      g.fillStyle = '#f6f6f7'; g.fillRect(0, 0, 680, 300)
      g.strokeStyle = '#dcdcdf'; g.beginPath(); g.moveTo(40, 262); g.lineTo(640, 262); g.stroke()
      g.fillStyle = '#e8e6df'; roundRect(g, 120, 180, 420, 14, 4); g.fill()
      g.fillStyle = '#d8d5cc'; g.fillRect(140, 194, 14, 68); g.fillRect(506, 194, 14, 68)
      g.fillStyle = '#2a2b30'; g.beginPath(); g.arc(560, 120, 26, 0, 7); g.fill()
      g.beginPath(); g.moveTo(532, 150); g.quadraticCurveTo(560, 142, 588, 150)
      g.lineTo(596, 262); g.lineTo(524, 262); g.closePath(); g.fill()
      const items: Array<[string, number]> = [['玻璃', 200], ['宝石', 280], ['硫磺', 360], ['封蜡', 440]]
      items.forEach((it, i) => {
        const on = ease(clamp((t - 0.25 - i * 0.12) / 0.2, 0, 1))
        g.fillStyle = on > 0.5 ? '#e8ecfb' : '#fdfdfc'
        g.strokeStyle = '#3d3e44'
        if (i === 1) {
          g.beginPath(); g.moveTo(it[1], 150); g.lineTo(it[1] + 18, 168)
          g.lineTo(it[1], 186); g.lineTo(it[1] - 18, 168); g.closePath(); g.stroke(); g.fill()
        } else {
          roundRect(g, it[1] - 18, 150, 36, 36, 5); g.stroke(); g.fill()
        }
        g.fillStyle = '#8b8b90'; g.font = '11px sans-serif'; g.textAlign = 'center'
        g.fillText(it[0], it[1], 210)
        if (on > 0 && on < 1) spark(g, it[1], 140, 2)
      })
      if (t > 0.62) {
        const w = 'electricus'
        const n = Math.floor(clamp((t - 0.62) / 0.18, 0, 1) * w.length)
        g.fillStyle = '#3056d3'; g.font = '600 30px Georgia,serif'; g.textAlign = 'center'
        g.fillText(w.slice(0, n), 340, 90)
        g.strokeStyle = '#3056d3'; g.beginPath()
        g.moveTo(250, 100); g.lineTo(430 * clamp((t - 0.62) / 0.3, 0, 1) + 120, 100); g.stroke()
        g.fillStyle = '#8b8b90'; g.font = '12px sans-serif'; g.fillText('琥珀般的', 340, 118)
      }
    },
  },
  {
    name: '富兰克林', meta: '1752 年 · 费城', dur: 16, bg: '#1c2027',
    lines: SUB(
      '1752 年 7 月，费城，雷雨将至。',
      '富兰克林和儿子把一只丝绸风筝送进雷雨云，麻绳末端只挂一把钥匙。',
      '麻绳纤维上蹦出电火花——天上的雷电，和琥珀吸草屑的，是同一种东西。',
    ),
    draw(g, t) {
      g.fillStyle = '#1c2027'; g.fillRect(0, 0, 680, 300)
      g.fillStyle = '#2a2f3a'
      const clouds: Array<[number, number, number]> = [[130, 60, 54], [210, 48, 64], [320, 58, 70], [440, 50, 58], [540, 64, 50]]
      clouds.forEach((c) => { g.beginPath(); g.arc(c[0], c[1], c[2], 0, 7); g.fill() })
      if (t > 0.12 && Math.sin(t * 40) > 0) {
        g.strokeStyle = '#e8d48b'; g.lineWidth = 2.4; g.beginPath()
        let lx = 300 + Math.sin(t * 3) * 40, ly = 20
        g.moveTo(lx, ly)
        for (let i = 0; i < 5; i++) { lx += (i % 2 ? -1 : 1) * (14 + Math.random() * 10); ly += 34; g.lineTo(lx, ly) }
        g.stroke(); g.lineWidth = 1
      }
      g.strokeStyle = '#3a4050'; g.beginPath(); g.moveTo(40, 262); g.lineTo(640, 262); g.stroke()
      g.fillStyle = '#3d4453'
      const bx = 250
      g.beginPath(); g.arc(bx, 150, 22, 0, 7); g.fill()
      g.beginPath(); g.moveTo(bx - 22, 176); g.lineTo(bx + 22, 176); g.lineTo(bx + 16, 262); g.lineTo(bx - 16, 262); g.closePath(); g.fill()
      g.beginPath(); g.arc(bx + 52, 178, 15, 0, 7); g.fill()
      g.beginPath(); g.moveTo(bx + 36, 196); g.lineTo(bx + 68, 196); g.lineTo(bx + 64, 262); g.lineTo(bx + 40, 262); g.closePath(); g.fill()
      const kh = ease(clamp(t / 0.4, 0, 1))
      const kx = 440 + Math.sin(t * 1.6) * 14, ky = 210 - kh * 150
      g.strokeStyle = '#5a6070'; g.beginPath(); g.moveTo(kx, ky); g.lineTo(bx + 20, 200); g.stroke()
      g.fillStyle = '#8b93a8'; g.beginPath(); g.moveTo(kx, ky - 26); g.lineTo(kx + 20, ky); g.lineTo(kx, ky + 26); g.lineTo(kx - 20, ky); g.closePath(); g.fill()
      g.beginPath(); g.moveTo(kx, ky - 26); g.lineTo(kx, ky + 26); g.moveTo(kx - 20, ky); g.lineTo(kx + 20, ky)
      g.strokeStyle = '#5a6070'; g.stroke()
      g.fillStyle = '#c9a94e'; roundRect(g, kx - 6, ky + 26, 12, 16, 3); g.fill()
      g.beginPath(); g.arc(kx, ky + 30, 6, 0, 7); g.strokeStyle = '#c9a94e'; g.stroke()
      if (t > 0.55) spark(g, kx, ky + 44, 4, '#e8d48b')
    },
  },
]

function markProgress() {
  try {
    const p = JSON.parse(localStorage.getItem('gewu-progress') || '{}')
    p.dian01 = true
    localStorage.setItem('gewu-progress', JSON.stringify(p))
  } catch { /* 隐私模式忽略 */ }
}

/**
 * 第 5 屏 · 史料剧场 + 对照 + 来源 + 实验报告。
 * 三幕画面照搬旧版；剧场放完后标记 dian01。
 */
export default function Theatre({
  question,
  note,
  guess,
}: {
  question: string
  note: string
  guess: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef(0)
  const tRef = useRef(0)
  const curRef = useRef(0)
  const playRef = useRef(false)

  const [cur, setCur] = useState(0)
  const [line, setLine] = useState('')
  const [ended, setEnded] = useState(false)
  const [concl, setConcl] = useState('')
  const [report, setReport] = useState('')
  const [copyText, setCopyText] = useState('📋 复制报告')

  const drawTheatre = () => {
    const g = canvasRef.current?.getContext('2d')
    if (!g) return
    const s = SCENES[curRef.current]
    const t = tRef.current
    g.clearRect(0, 0, 680, 300)
    s.draw(g, t)
    g.fillStyle = s.bg === '#1c2027' ? 'rgba(28,32,39,.9)' : 'rgba(255,255,255,.9)'
    roundRect(g, 18, 16, 190, 54, 10); g.fill()
    avatar(g, curRef.current, 48, 43)
    g.fillStyle = s.bg === '#1c2027' ? '#e8eaf0' : '#17181c'
    g.font = '600 13px sans-serif'; g.textAlign = 'left'
    g.fillText(s.name, 76, 38)
    g.fillStyle = s.bg === '#1c2027' ? '#9aa0ae' : '#8b8b90'
    g.font = '11px sans-serif'
    g.fillText(s.meta, 76, 56)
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
      drawTheatre()
      if (tRef.current < SCENES[curRef.current].dur) {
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
    if (curRef.current < SCENES.length - 1) {
      curRef.current += 1
      setCur(curRef.current)
      tRef.current = 0
      play()
    } else {
      playRef.current = false
      cancelAnimationFrame(rafRef.current)
      setEnded(true)
      markProgress()
    }
  }

  const buildReport = () => {
    const L = [
      '════ 实验报告 · 琥珀之谜（摩擦起电）════',
      '课程：格物 · 重走物理学史（电 01）',
      '日期：' + new Date().toLocaleDateString('zh-CN'),
      '',
      '【一、我的提问】', question.trim() || '（未填写）', '',
      '【二、实验记录】', note.trim() || '（未填写）', '',
      '【三、我的猜想】', guess.trim() || '（未填写）', '',
      '【四、结论与反思】', concl.trim() || '（未填写）', '',
      '【五、真实的历史结论】',
      '摩擦使电荷在物体间转移；吸引轻小物体的，是带电体周围的电的作用。', '',
      '【来源】Gilbert《De Magnete》1600；郭奕玲/沈慧君《物理学史》清华出版社 2005；Whittaker《A History of the Theories of Aether and Electricity》1910。',
    ]
    setReport(L.join('\n'))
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
    a.download = '实验报告-琥珀之谜.txt'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <section className="stage show">
      <div className="tag">回看历史</div>
      <h2>你刚才走的路，人类走了 2600 年</h2>
      <div className="theatre">
        <canvas id="thc" ref={canvasRef} width={680} height={300} />
        <div className="subtitle" style={{ opacity: line ? 1 : 0 }}>{line}</div>
      </div>
      <div className="thbar">
        <div className="dots">
          {SCENES.map((_, i) => <i key={i} className={i === cur ? 'on' : ''} />)}
        </div>
        <div>
          <button className="mini" onClick={replay}>↺ 重播本幕</button>
          <button className="mini" onClick={next}>下一幕 →</button>
        </div>
      </div>

      {ended && (
        <div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, margin: '18px 0 10px' }}>
            <thead>
              <tr style={{ color: '#8b8b90' }}>
                <th style={{ textAlign: 'left', fontWeight: 500, padding: 8, borderBottom: '1px solid #e7e7e9' }}>你的路径</th>
                <th style={{ textAlign: 'left', fontWeight: 500, padding: 8, borderBottom: '1px solid #e7e7e9' }}>历史的路径</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['看到怪事：纸屑自己跳起来', '泰勒斯看到草屑飞向琥珀'],
                ['提出自己的问题', '人类困惑了两千多年，一度以为是灵魂'],
                ['动手实验、记录规律', '吉尔伯特试了几十种材料，写下《论磁》'],
                ['说出自己的猜想', '电：摩擦时发生了电荷转移'],
              ].map(([a, b], i) => (
                <tr key={i}>
                  <td style={{ padding: 8, borderBottom: i < 3 ? '1px solid #f0f0f2' : 'none' }}>{a}</td>
                  <td style={{ padding: 8, borderBottom: i < 3 ? '1px solid #f0f0f2' : 'none' }}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>你没有背"摩擦起电"这四个字——<b>你经历了它被发现的那一刻。</b></p>
          <p className="muted">
            留给你的追问：摩擦时转移的到底是什么？（提示：原子中比原子小得多的那种粒子。它在"库仑定律"一关等你。）
          </p>

          <div style={{ borderTop: '1px solid var(--line)', marginTop: 20, paddingTop: 18 }}>
            <h3 style={{ fontSize: 15, fontWeight: 500 }}>本关知识点来源</h3>
            <p className="muted" style={{ margin: '8px 0 2px' }}>
              · 泰勒斯琥珀吸草屑的记载与"灵魂"之说：亚里士多德《论灵魂》转述；郭奕玲、沈慧君《物理学史》（第 2 版），清华大学出版社，2005，第一章。
            </p>
            <p className="muted" style={{ margin: '2px 0' }}>
              · "electricus"命名与《论磁》（1600）：W. Gilbert, <i>De Magnete</i>，伦敦，1600 年。
            </p>
            <p className="muted" style={{ margin: '2px 0' }}>
              · 电学史总体框架：E. Whittaker,《以太与电的理论史》（A History of the Theories of Aether and Electricity），1910 年。
            </p>
            <p className="muted" style={{ margin: '2px 0' }}>
              · "摩擦起电 = 电荷转移"的现代表述：人民教育出版社《义务教育教科书·物理》九年级全一册，第十五章。
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--line)', marginTop: 20, paddingTop: 18 }}>
            <h3 style={{ fontSize: 15, fontWeight: 500 }}>实验报告</h3>
            <p className="muted" style={{ margin: '8px 0' }}>
              系统已汇总你的提问、实验记录与猜想。补一句"结论与反思"即可导出。
            </p>
            <textarea
              value={concl}
              onChange={(e) => setConcl(e.target.value)}
              placeholder="结论与反思：对照真实历史，你的猜想对了几成？哪一步最出乎意料？"
            />
            <div style={{ marginTop: 10 }}>
              <button className="btn" style={{ marginTop: 6 }} onClick={buildReport}>生成报告</button>
            </div>
            {report && (
              <>
                <pre id="reportOut" className="show">{report}</pre>
                <div className="end-links">
                  <button className="btn ghost" style={{ marginTop: 0 }} onClick={copy}>{copyText}</button>
                  <button className="btn ghost" style={{ marginTop: 0 }} onClick={download}>⬇ 下载 .txt</button>
                </div>
              </>
            )}
          </div>

          <div className="end-links">
            <a className="btn ghost" href="../index.html" style={{ textDecoration: 'none' }}>← 返回发现之路</a>
            <button className="btn" onClick={() => alert('把腾讯问卷链接填到这里（friction/Theatre.tsx）')}>📝 花 30 秒反馈这一关</button>
            <button className="btn ghost" onClick={() => window.location.reload()}>↺ 再玩一遍</button>
          </div>
        </div>
      )}
    </section>
  )
}
