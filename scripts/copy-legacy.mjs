/**
 * 把 legacy/ 原样拷进产物，保证旧版页面在新工程里仍然能打开对照。
 * 只拷不编译——这些文件改造期间不动，等对应关卡迁移完成再删除。
 */
import { cp, rm } from 'node:fs/promises'

const src = 'legacy'
const dest = 'dist/web/legacy'

await rm(dest, { recursive: true, force: true })
await cp(src, dest, {
  recursive: true,
  filter: (p) => !p.endsWith('.DS_Store'),
})
console.log('[gewu] legacy/ → dist/web/legacy/')
