import { useCallback, useState } from 'react'
import { TorsionBalance } from './TorsionBalance'
import './story.css'

/**
 * 样板页：库仑 · 电扭秤（1785）。
 * 目前只做这一页，用来看「程序画的装置」质感够不够。
 * 头像框是占位（正式版换成豆包画像）。
 */
export function SamplePage() {
  const [playKey, setPlayKey] = useState(0)
  const replay = useCallback(() => setPlayKey((k) => k + 1), [])

  return (
    <div className="cs-page">
      <TorsionBalance playKey={playKey} />

      <div className="cs-scrim" />

      <header className="cs-head">
        <div className="cs-portrait" aria-label="库仑的画像位（待换）">
          <svg viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="15" r="7" fill="#d6b676" />
            <path d="M6 37c1.2-8 6.6-12 14-12s12.8 4 14 12" fill="#d6b676" />
          </svg>
        </div>
        <div>
          <div className="cs-kicker">1785 · 巴黎</div>
          <h1 className="cs-title">电扭秤</h1>
        </div>
      </header>

      <div className="cs-foot">示意动画 · 非按比例</div>

      <div className="cs-copy">
        <p className="cs-p">
          1785 年，库仑的第一篇论文写了电扭秤：玻璃缸里垂下一根极细的银丝，丝下吊着一根横杆，杆头粘一只带电的小球。
        </p>
        <p className="cs-p">
          另一只同号电的小球一靠近，横杆就被推开；拧动顶上的旋钮把横杆转回原位⁠——拧过多少度，力就有多大。
        </p>
        <p className="cs-p cs-p--note">
          玻璃缸直径与高各 12 英寸（30 厘米），顶上刻度环 360 格。
        </p>
      </div>

      <button className="cs-replay" onClick={replay} type="button">
        重看一遍 ↻
      </button>
    </div>
  )
}

export default SamplePage
