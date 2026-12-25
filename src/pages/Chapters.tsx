import { Shell } from '@/components/Shell'
import { BOARDS, findBoard } from '@/shared/curriculum'

/**
 * 第二页：某个板块下的关卡列表。
 * 用 ?b=electric 之类的查询参数区分板块，静态托管不需要服务器重写。
 */
export function Chapters() {
  const key = new URLSearchParams(window.location.search).get('b')
  const board = findBoard(key)
  const ready = board.chapters.length > 0

  return (
    <Shell
      title={board.name}
      lead={board.desc}
      back={{ href: '../index.html', label: '返回板块' }}
    >
      {ready ? (
        <div className="grid gap-3">
          {board.chapters.map((c) => (
            <a
              key={c.code}
              href={'../' + c.path}
              className="gw-card flex items-start justify-between gap-4 no-underline transition hover:border-accent"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-sub">
                  <span>{c.code}</span>
                  {c.note && (
                    <span className="rounded-full border border-line px-2 py-0.5 text-[10px] normal-case tracking-normal text-accent">
                      {c.note}
                    </span>
                  )}
                </div>
                <div className="mt-2 font-serif text-lg font-semibold text-ink">{c.title}</div>
                <p className="mt-1 text-[13px] leading-relaxed text-sub">{c.desc}</p>
              </div>
              <span className="mt-1 shrink-0 text-[13px] text-accent">开始 →</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="gw-card">
          <div className="font-serif text-lg font-semibold text-ink">这个板块还在筹备</div>
          <p className="mt-2 text-[13px] leading-relaxed text-sub">
            目前已经能玩的是电和力。声、光、热会按同样的方式做：先让人看见一个怪现象，再动手，再对史料。
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a className="gw-btn" href="./index.html?b=electric">去电</a>
            <a className="gw-btn" href="./index.html?b=mech">去力</a>
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-line pt-5">
        <div className="text-[12px] text-sub">换个板块</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {BOARDS.map((b) => (
            <a
              key={b.key}
              href={'./index.html?b=' + b.key}
              className={`rounded-full border px-3 py-1.5 text-[13px] no-underline transition ${
                b.key === board.key
                  ? 'border-accent bg-accent-weak text-accent'
                  : 'border-line text-ink hover:border-accent hover:text-accent'
              }`}
            >
              {b.name}
              <span className="ml-1 text-[11px] text-sub">{b.chapters.length || '筹备'}</span>
            </a>
          ))}
        </div>
      </div>
    </Shell>
  )
}
