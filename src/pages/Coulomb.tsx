import { Shell } from '@/components/Shell'

/**
 * 电学 04 · 库仑定律 —— 占位。
 * 第三批迁移 30 页、五个时代的那套结构，同时把模型点评改成走后端。
 */
export function Coulomb() {
  return (
    <Shell
      title="库仑定律"
      lead="这一屏将在第三批迁移。它是三页里最难的一页，因为 30 屏的状态和模型点评缠在一起。"
      back={{ href: '../', label: '回首页' }}
    >
      <div className="gw-card text-[13px] leading-relaxed text-sub">
        <p className="text-ink">这一批要解决的三件事：</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>把 30 屏的翻页状态从内联脚本里拆出来，换成明确的页面数据</li>
          <li>模型点评改走 <code className="rounded bg-[#f4f4f5] px-1">/api/chat</code>，浏览器不再存 Key</li>
          <li>删掉右下角的齿轮设置面板，清掉旧键 <code className="rounded bg-[#f4f4f5] px-1">gewu-ai</code></li>
        </ul>
      </div>
    </Shell>
  )
}
