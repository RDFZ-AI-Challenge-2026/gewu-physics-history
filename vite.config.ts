import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const base = process.env.NEXT_PUBLIC_BASE_PATH
  ? process.env.NEXT_PUBLIC_BASE_PATH.replace(/\/+$/, '') + '/'
  : './'

export default defineConfig({
  base,
  experimental: {
    renderBuiltUrl() { return { relative: true } },
  },
  plugins: [react()],
  resolve: { alias: { '@': r('./src') } },
  build: {
    outDir: 'dist/web',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: r('./index.html'),
        chapters: r('./chapters/index.html'),
        friction: r('./friction/index.html'),
        coulomb: r('./coulomb/index.html'),
        inertia: r('./inertia/index.html'),
        coulombStory: r('./coulomb-story/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    proxy: { '/api': { target: 'http://127.0.0.1:8787', changeOrigin: true } },
  },
})
