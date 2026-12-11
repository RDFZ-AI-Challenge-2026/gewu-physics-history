export const siteBase: string
export const apiBase: string
export function requestLogin(): void
export function confirmIdentity(): Promise<{ student: unknown | null; generation: number; signal: AbortSignal }>
export function isCurrent(generation: number): boolean
