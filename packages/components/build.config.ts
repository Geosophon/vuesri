import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { definePackageBuild } from '@lib-env/build-utils'

/**
 * 组件包
 *
 * 入口分两类，与迁移前 gulpfile 的 bundleComponents / bundleComponentsSrcTs 一一对应：
 * - 组件根目录 index.ts  -> dist/components/<component>/index.js
 * - 组件 src 内的 ts     -> dist/components/<component>/src/<file>.js
 *
 * 每个入口独立打包，产物自包含（不产生共享 chunk），与迁移前的 rollup 逐文件打包一致。
 */
export default definePackageBuild({
  root: __dirname,
  outDir: path.resolve(__dirname, '../../dist/components'),
  entries: [
    '*/index.ts',
    '*/src/**/*.ts',
  ],
  plugins: [
    vue(),
    vueJsx(),
  ],
})
