import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { definePackageBuild } from '@lib-env/build-utils'

/**
 * 共享包：每个 index.ts 一个入口
 * <dir>/index.ts -> dist/shared/<dir>/index.js
 */
export default definePackageBuild({
  root: __dirname,
  outDir: path.resolve(__dirname, '../../dist/shared'),
  entries: [
    '**/index.ts',
  ],
  plugins: [
    vue(),
    vueJsx(),
  ],
})
