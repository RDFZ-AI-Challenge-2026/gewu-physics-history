import { siteBase, apiBase } from '../../legacy/shared/identity.js'

export interface GwConfig { apiBase: string }
declare global {
  interface Window { __GEWU_CONFIG__?: Partial<GwConfig> }
}

export const config = { apiBase }
export const asset = (path: string) => `${siteBase}${path.replace(/^\/+/, '')}`
