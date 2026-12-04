/**
 * 运行时配置
 *
 * 部署基址可能有三种情况，按优先级从高到低：
 *   1. 页面里注入 window.__GEWU_CONFIG__ = { apiBase: '/gewu/api' }
 *   2. 构建时环境变量 VITE_API_BASE
 *   3. 默认 '/api'（后端与前端同域根路径）
 *
 * 页面、资源的路径由 Vite 的 base 决定（见 vite.config.ts），这里只管接口地址。
 */
export interface GwConfig {
  apiBase: string
}

declare global {
  interface Window {
    __GEWU_CONFIG__?: Partial<GwConfig>
  }
}

const stripSlash = (s: string) => s.replace(/\/+$/, '')

/**
 * 站点根路径。
 * 打包后本模块位于 {基址}assets/xxx.js，砍掉 /assets/ 之后剩下的就是站点基址：
 *   根部署   /assets/home-abc.js      → '/'
 *   子目录   /gewu/assets/home-abc.js → '/gewu/'
 * 开发时路径是 /src/shared/config.ts，取不到 /assets/，回落到 '/'。
 */
function detectSiteBase(): string {
  try {
    const pathname = new URL(import.meta.url).pathname
    const at = pathname.lastIndexOf('/assets/')
    if (at >= 0) return pathname.slice(0, at + 1)
  } catch {
    /* import.meta.url 不可用时走回落 */
  }
  return '/'
}

const injected = typeof window !== 'undefined' ? window.__GEWU_CONFIG__?.apiBase : undefined
const built = import.meta.env.VITE_API_BASE as string | undefined

// 默认与后端同域、挂在站点基址下：根部署是 /api，子目录部署是 /gewu/api
const fallback = `${detectSiteBase()}api`

export const config = {
  apiBase: stripSlash(injected || built || fallback),
}

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
