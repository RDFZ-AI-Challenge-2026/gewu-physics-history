import { useState } from 'react'

const CHIPS = [
  '为什么摩擦过的梳子能吸住纸屑？',
  '吸住之后为什么又掉下来了？',
  '湿梳子还吸得住吗？',
  '梳子和头发之间发生了什么？',
]

/**
 * 第 2 屏 · 提问。
 * 规则版引导一字未改地照搬——老师要求保留这套离线反馈。
 * 将来接 AI 时只换 judge() 这一个函数，界面不用动。
 */
function judge(q: string): { html: string; lv: 0 | 1 | 2 } {
  if (!q) {
    return { html: '先写下一个问题——哪怕它看起来很幼稚。科学史上的大部分开端，都挺"幼稚"的。', lv: 0 }
  }
  if (/为什么|怎么|如何/.test(q) && /吸|纸屑|梳/.test(q)) {
    return {
      html: '这正是吉尔伯特当年追问的问题：<b>隔空吸引纸屑的，到底是什么？</b>提示一个方向——摩擦前后，梳子本身有什么不一样了？去实验台亲手验证。',
      lv: 2,
    }
  }
  if (/湿|水/.test(q)) {
    return {
      html: '非常敏锐。水会对这种"东西"做什么？实验台上专门给你准备了"打湿梳子"的按钮，去把这个问题做出来。',
      lv: 2,
    }
  }
  if (/掉|掉落/.test(q)) {
    return {
      html: '你注意到了一个别人容易忽略的细节：吸住之后又掉落。是纸屑变了，还是梳子变了？实验时盯着记号的变化。',
      lv: 1,
    }
  }
  if (/头发|摩擦/.test(q)) {
    return {
      html: '对，可疑点就在"摩擦"这个动作上。两样东西摩擦时，它们之间可能发生了某种"交换"。去实验台试试。',
      lv: 1,
    }
  }
  if (/电|电荷/.test(q)) {
    return { html: '你自己想到了这个词——不是书上告诉你的。去实验台，用实验支撑你的直觉。', lv: 2 }
  }
  if (/[?？吗]/.test(q)) {
    return { html: '这是个值得动手验证的问题。带上它去实验台，让实验来回答。', lv: 1 }
  }
  return {
    html: '试着在问题里加上"为什么"或"会怎样"，它会更锋利。比如：为什么<b>摩擦过后</b>的梳子才能吸纸屑？',
    lv: 0,
  }
}

export default function Ask({
  value,
  onChange,
  onNext,
}: {
  value: string
  onChange: (v: string) => void
  onNext: () => void
}) {
  const [reply, setReply] = useState<{ html: string; lv: 0 | 1 | 2 } | null>(null)

  return (
    <section className="stage show">
      <div className="tag">提问</div>
      <h2>你想弄明白什么？</h2>
      <p>科学不从答案开始，从问题开始。写下你现在最想问的一个问题——觉得幼稚也没关系，这个问题没有对错。</p>
      <div className="chips">
        {CHIPS.map((c) => (
          <button key={c} className="chip" onClick={() => onChange(c)}>
            {c}
          </button>
        ))}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="用你自己的话写下来……"
      />
      {reply && (
        <div
          className="reply show"
          dangerouslySetInnerHTML={{ __html: (reply.lv === 2 ? '★ ' : reply.lv === 1 ? '☆ ' : '') + reply.html }}
        />
      )}
      <div className="center">
        <button className="btn" onClick={() => setReply(judge(value.trim()))}>
          说出我的问题
        </button>
        {reply && reply.lv >= 1 && (
          <button className="btn ghost" onClick={onNext}>带着问题做实验 →</button>
        )}
      </div>
      <p className="muted" style={{ marginTop: 12 }}>
        正式版中，这一步由 AI 判断你的问题与历史上关键问题的距离，并像导师一样追问你。原型阶段先用规则代替。
      </p>
    </section>
  )
}
