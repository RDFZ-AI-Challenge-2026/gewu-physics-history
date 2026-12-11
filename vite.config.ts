import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

/**
 * 部署基址：
 *   默认 './'（相对路径），产物可以放在任意子目录里，不需要改代码。
 *   如果平台要求根路径，构建时传 VITE_BASE=/ 即可。
 */
const base = process.env.VITE_BASE || './'

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: { '@': r('./src') },
  },
  build: {
    outDir: 'dist/web',
    emptyOutDir: true,
    // 三个真入口，构建出来就是三份 html，不依赖服务器做 URL 重写
    rollupOptions: {
      input: {
        home: r('./index.html'),
        friction: r('./friction/index.html'),
        coulomb: r('./coulomb/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    // 开发时把 /api 转给本地 Node 后台，前后端分开跑
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      },
    },
  },
})
