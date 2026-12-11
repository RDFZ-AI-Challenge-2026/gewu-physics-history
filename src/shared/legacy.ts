/**
 * 旧版本遗留数据清理
 *
 * 旧版把模型地址和 Key 明文存在浏览器里，一共两个键：
 *   gewu:ai    力学关的设置面板写的
 *   gewu-ai    库仑关的设置面板写的
 *
 * 现在 Key 由部署者在后台配，这两个键既用不上、也不该留着，
 * 所以进任何一页时都清掉。
 *
 * 但是——进度一个都不能动：
 *   gewu-progress       首页的关卡解锁标记
 *   gewu:progress:<页面> 每关翻到第几页
 * 清理逻辑只按白名单删，绝不用 clear()，否则学生会发现自己白闯了一遍。
 */
const CREDENTIAL_KEYS = ['gewu:ai', 'gewu-ai'] as const

export interface PurgeResult {
  removed: string[]
  kept: string[]
}

export function purgeLegacyCredentials(): PurgeResult {
  const removed: string[] = []
  const kept: string[] = []
  if (typeof localStorage === 'undefined') return { removed, kept }

  for (const key of CREDENTIAL_KEYS) {
    try {
      if (localStorage.getItem(key) !== null) {
        localStorage.removeItem(key)
        removed.push(key)
      }
    } catch {
      /* 隐私模式下 localStorage 可能不可写，忽略即可 */
    }
  }

  // 进度原样保留，只是统计一下，方便验收时核对
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i)
      if (key && (key === 'gewu-progress' || key.startsWith('gewu:progress:'))) kept.push(key)
    }
  } catch {
    /* 同上 */
  }

  return { removed, kept }
}
