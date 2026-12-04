/** 画布共用的小工具 */
export const ease = (t: number) => 1 - Math.pow(1 - t, 3)
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export function roundRect(
  c: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}
