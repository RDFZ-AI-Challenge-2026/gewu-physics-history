/**
 * 把 legacy/ 原样拷进产物，保证旧版页面在新工程里仍然能打开对照。
 * 只拷不编译——这些文件改造期间不动，等对应关卡迁移完成再删除。
 */
import { cp, rm } from 'node:fs/promises'

const src = 'legacy'
const dest = 'dist/web/legacy'

await rm(dest, { recursive: true, force: true })
// 已迁移的页面不再随产物发布：旧版库仑关里还留着"学生填 Key"的设置面板，
// 老师要求移除这个入口，所以它只能留在仓库里做对照，不能出现在线上产物中。
const RETIRED = new Set(['game-friction.html', 'game-coulomb.html', 'index.html'])

await cp(src, dest, {
  recursive: true,
  filter: (p) => {
    const base = p.split('/').pop() || ''
    if (p.endsWith('.DS_Store')) return false
    if (RETIRED.has(base)) return false
    return true
  },
})
console.log('[gewu] legacy/ → dist/web/legacy/')
