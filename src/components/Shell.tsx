import type { ReactNode } from 'react'

interface ShellProps {
  title: string
  lead?: string
  back?: { href: string; label: string }
  children: ReactNode
}

/**
 * 三个入口共用的外壳。
 * 第二批迁移真实页面时，这个外壳会被换成各关自己的版式，
 * 现在的作用只是让骨架能跑、能看出 Tailwind 和设计令牌是对的。
 */
export function Shell({ title, lead, back, children }: ShellProps) {
  return (
    <div className="gw-shell flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="gw-wrap flex h-14 items-center justify-between">
          <a href={back?.href ?? './index.html'} className="flex items-baseline gap-2 no-underline">
            <span className="font-serif text-lg font-semibold text-ink">格物</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-sub">GeWu</span>
          </a>
          {back && (
            <a href={back.href} className="text-[13px] text-sub no-underline hover:text-accent">
              ← {back.label}
            </a>
          )}
        </div>
      </header>

      <main className="gw-wrap flex-1 py-12">
        <h1 className="font-serif text-[28px] font-semibold leading-snug text-ink">{title}</h1>
        {lead && <p className="mt-3 text-[15px] leading-relaxed text-sub">{lead}</p>}
        <div className="mt-8">{children}</div>
      </main>

      <footer className="border-t border-line py-6">
        <div className="gw-wrap text-[12px] text-sub">
          格物 GeWu · 重走物理学史
        </div>
      </footer>
    </div>
  )
}
