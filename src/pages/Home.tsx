import { useEffect, useState } from 'react'
import { Shell } from '@/components/Shell'
import { health } from '@/shared/api'
import { purgeLegacyCredentials } from '@/shared/legacy'

interface Entry {
  code: string
  title: string
  desc: string
  href?: string
  note?: string
}

const ENTRIES: Entry[] = [
  {
    code: '电 01',
    title: '摩擦起电',
    desc: '琥珀与毛皮，两千年前的第一笔静电记录。',
    href: './friction/',
  },
  {
    code: '电 04',
    title: '库仑定律',
    desc: '扭秤、平方反比，以及五个时代的接力。',
    href: './coulomb/',
  },
  {
    code: '力 02',
    title: '落体之争',
    desc: '伽利略、斜面、水钟，与一场四百年的争论。',
    href: './legacy/m2-fall.html',
    note: '旧版直达，未重构',
  },
]

export function Home() {
  const [backend, setBackend] = useState('检查中…')
  const [purged, setPurged] = useState('')

  useEffect(() => {
    const result = purgeLegacyCredentials()
    setPurged(
      result.removed.length
        ? `已清理旧凭据 ${result.removed.join('、')}`
        : '没有发现旧凭据',
    )
    health().then((r) =>
      setBackend(
        r.ok
          ? `已接入${r.detail ? ' · ' + r.detail : ''}`
          : import.meta.env.DEV
            ? `未接入（${r.detail}）`
            : '未接入，当前使用离线引导',
      ),
    )
  }, [])

  return (
    <Shell
      title="重走物理学史"
      lead="一个球从斜坡上滚下来，要用多久？这个问题在四百年前把整个欧洲的聪明人问倒了一次。"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {ENTRIES.map((e) => {
          const inner = (
            <>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-sub">
                <span>{e.code}</span>
                {e.note && <span className="normal-case tracking-normal">{e.note}</span>}
              </div>
              <div className="mt-3 font-serif text-lg font-semibold text-ink">{e.title}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-sub">{e.desc}</p>
            </>
          )
          return e.href ? (
            <a
              key={e.code}
              href={e.href}
              className="gw-card no-underline transition hover:border-accent"
            >
              {inner}
            </a>
          ) : (
            <div key={e.code} className="gw-card">
              {inner}
            </div>
          )
        })}
      </div>

      <div className="mt-8 rounded-xl border border-line bg-white p-5 text-[13px] leading-relaxed text-sub">
        <div className="mb-2 font-medium text-ink">关于这一版</div>
        <p>电学 01 摩擦起电、04 库仑定律已迁入新工程；力学 02 仍是旧版，入口照旧。</p>
        <p className="mt-1">模型点评：{backend}</p>
        <p className="mt-1">进度：{purged}。闯关记录保存在你自己的浏览器里，不会被清掉。</p>
      </div>
    </Shell>
  )
}
