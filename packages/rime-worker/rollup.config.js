import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'
import { nodeResolve } from '@rollup/plugin-node-resolve'
import replace from '@rollup/plugin-replace'
import esbuild from 'rollup-plugin-esbuild'
import json from '@rollup/plugin-json'

const isProd = process.env.NODE_ENV === 'production'
const __dirname = dirname(fileURLToPath(import.meta.url))

const inputFile = resolve(__dirname, 'src/worker.ts')
const outputDir = resolve(__dirname, 'dist')

export default {
  input: inputFile,
  output: {
    dir: outputDir,
    sourcemap: !isProd,
    format: 'iife'
  },
  plugins: [
    replace({
      preventAssignment: true,
      values: {
        __RIME_CDN__: process.env.RIME_CDN || '',
        __LIBRESERVICE_CDN__: process.env.LIBRESERVICE_CDN || ''
      }
    }),
    json(),
    nodeResolve(),
    esbuild({
      sourceMap: !isProd,
      minify: isProd
    })
  ]
}
