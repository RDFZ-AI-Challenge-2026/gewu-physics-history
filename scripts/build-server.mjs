/**
 * 把后台打成一个单文件。
 * 目的：dist/server/index.mjs 复制到任何一台有 node 20+ 的机器上都能直接跑，
 * 不需要 node_modules、不需要源码、不需要 tsx。
 */
import { build } from 'esbuild'
import { rm } from 'node:fs/promises'

await rm('dist/server', { recursive: true, force: true })

await build({
  entryPoints: ['server/src/index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  outfile: 'dist/server/index.mjs',
  legalComments: 'none',
  banner: {
    js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);",
  },
  logLevel: 'info',
})
