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
    note: '第二批迁移',
  },
  {
    code: '电 04',
    title: '库仑定律',
    desc: '扭秤、平方反比，以及五个时代的接力。',
    href: './coulomb/',
    note: '第三批迁移',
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
    health().then((r) => setBackend(r.ok ? `后台在线 · ${r.detail}` : `后台未启动（${r.detail}）`))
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
        <div className="mb-2 font-medium text-ink">工程状态</div>
        <p>前端：Vite + React + TypeScript + Tailwind，多入口静态产物，可部署在任意子目录。</p>
        <p className="mt-1">接口：{backend}</p>
        <p className="mt-1">本地数据：{purged}；闯关进度保持不动。</p>
        <p className="mt-3 text-[12px]">
          旧版页面整份保留在 <code className="rounded bg-[#f4f4f5] px-1">legacy/</code>
          ，用于逐屏对照，不在本次改造范围内。
        </p>
      </div>
    </Shell>
  )
}
