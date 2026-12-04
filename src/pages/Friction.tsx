import { Shell } from '@/components/Shell'

/**
 * 电学 01 · 摩擦起电 —— 占位。
 * 第二批把 legacy/game-friction.html 的 5 段内容与琥珀/毛皮的动效搬过来。
 */
export function Friction() {
  return (
    <Shell
      title="摩擦起电"
      lead="这一屏将在第二批迁移。旧版仍可在 legacy/game-friction.html 打开对照。"
      back={{ href: '../', label: '回首页' }}
    >
      <div className="gw-card text-[13px] leading-relaxed text-sub">
        <p className="text-ink">迁移时要原样带走的东西：</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>琥珀与毛皮的静电场景，以及“吸起纸屑”的动画时序</li>
          <li>五段内容的顺序，以及每段后面那道选择题</li>
          <li>离线反馈文案：断网时也要能给出一次追问</li>
          <li>解锁标记 <code className="rounded bg-[#f4f4f5] px-1">gewu-progress</code> 里的 dian01</li>
        </ul>
      </div>
    </Shell>
  )
}
