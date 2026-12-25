/**
 * 豆包素材位。
 * 把导出的图片 / 视频按名字丢进 ./media/ 即可自动生效：
 *   s-*.jpg / .png / .webp   场景画面（16:9）
 *   v-*.mp4 / .webm          场景短视频（无音轨、循环用）
 *   p-<id>.jpg               科学家肖像（牛顿/爱皮努斯/伯努利/富兰克林/普利斯特利/
 *                            罗比逊/卡文迪什/库仑/泊松/格林/高斯 → p-newton …）
 * 没有文件时返回 undefined，页面走程序画面或占位框。
 */
const files = import.meta.glob('./media/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const EXTS = ['mp4', 'webm', 'jpg', 'jpeg', 'png', 'webp']

export function slotUrl(name: string): string | undefined {
  const keys = Object.keys(files)
  for (const ext of EXTS) {
    const target = `./media/${name}.${ext}`.toLowerCase()
    const hit = keys.find((k) => k.toLowerCase() === target)
    if (hit) return files[hit]
  }
  return undefined
}

export function isVideoUrl(url: string) {
  return /\.(mp4|webm)(\?|$)/i.test(url)
}
