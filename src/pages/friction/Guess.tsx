import { useState } from 'react'

/**
 * 第 4 屏 · 猜想。
 * 关键词反馈规则照搬旧版；提交有效猜想后才放行第 5 屏。
 */
export default function Guess({
  value,
  onChange,
  onNext,
}: {
  value: string
  onChange: (v: string) => void
  onNext: () => void
}) {
  const [reply, setReply] = useState<string | null>(null)
  const [ok, setOk] = useState(false)

  const submit = () => {
    const g = value.trim()
    if (!g) {
      setReply('先大胆写下一句猜想——写错了完全没关系，泰勒斯还猜过"琥珀里有灵魂"呢。')
      return
    }
    const hasE = /电|电荷/.test(g)
    const hasTrans = /转移|移动|跑|交换|摩擦/.test(g)
    setReply(
      '<b>你的猜想已被记录。</b>' +
        (hasE ? '你独立地走到了"电"这个概念面前——' : '') +
        '不管猜对猜错，历史上有资格评判它的人还没出生呢。现在去看看真实的答案，顺便对照一下：你的思路和他们的差在哪、像在哪。' +
        (hasTrans && hasE
          ? '<br>（顺便说：你已经同时抓住"转移"和"电"两个关键——这正是现代物理的解释方向。）'
          : ''),
    )
    setOk(true)
  }

  return (
    <section className="stage show">
      <div className="tag">猜想</div>
      <h2>用一句话解释它</h2>
      <p>不看任何资料。基于你刚才亲手做出来的实验，说说你认为：</p>
      <p>
        <b>摩擦到底让梳子发生了什么？这种能隔空吸纸屑的东西，你最合理的猜想是什么？</b>
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="大胆写。历史上的人猜错过无数次，猜想本来就允许错……"
      />
      <div className="center">
        <button className="btn" onClick={submit}>提交猜想</button>
      </div>
      {reply && <div className="reply show" dangerouslySetInnerHTML={{ __html: reply }} />}
      {ok && (
        <div className="center">
          <button className="btn ghost" onClick={onNext}>现在，回看 2600 年的历史 →</button>
        </div>
      )}
    </section>
  )
}
