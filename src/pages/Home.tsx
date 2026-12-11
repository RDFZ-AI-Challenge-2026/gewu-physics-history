import { useEffect, useState } from 'react'
import { Shell } from '@/components/Shell'
import { health } from '@/shared/api'
import { BOARDS } from '@/shared/curriculum'
import { purgeLegacyCredentials } from '@/shared/legacy'

export function Home() {
  const [backend, setBackend] = useState('检查中…')
  const [purged, setPurged] = useState('')

  useEffect(() => {
    const result = purgeLegacyCredentials()
    setPurged(result.removed.length ? `已清理旧凭据 ${result.removed.join('、')}` : '没有发现旧凭据')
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
      lead="先选一个板块。每一关都是一次真实发生过的争论，你要亲手动一遍，再看当年的人怎么想。"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BOARDS.map((b) => {
          const count = b.chapters.length
          return (
            <a
              key={b.key}
              href={`./chapters/?b=${b.key}`}
              className={`gw-card flex flex-col justify-between no-underline transition hover:border-accent ${
                count ? '' : 'bg-[#fafafa]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-2xl font-semibold leading-none text-ink">{b.name}</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-sub">{b.en}</span>
                </div>
                <div className="mt-3 text-[14px] font-medium text-ink">{b.tagline}</div>
                <p className="mt-2 text-[13px] leading-relaxed text-sub">{b.desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[12px] text-sub">
                <span>{count ? `${count} 关可玩` : '筹备中'}</span>
                <span className="text-accent">{count ? '进入 →' : '看看 →'}</span>
              </div>
            </a>
          )
        })}
      </div>

      <div className="mt-8 rounded-xl border border-line bg-white p-5 text-[13px] leading-relaxed text-sub">
        <div className="mb-2 font-medium text-ink">关于这一版</div>
        <p>电与力的关卡已经能玩；声、光、热还在筹备，进去只看到规划。</p>
        <p className="mt-1">模型点评：{backend}</p>
        <p className="mt-1">进度：{purged}。闯关记录保存在你自己的浏览器里，不会被清掉。</p>
      </div>
    </Shell>
  )
}
