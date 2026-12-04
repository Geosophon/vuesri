import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { definePackageBuild } from '@lib-env/build-utils'

/**
 * 发布入口 @vuesri/core
 *
 * 只做聚合导出，子模块全部走 external，产物保持 dist/index.esm.js（与迁移前一致）
 */
export default definePackageBuild({
  root: __dirname,
  outDir: path.resolve(__dirname, '../../dist'),
  entries: [
    'index.ts',
  ],
  fileName: name => (name === 'index' ? 'index.esm.js' : `${name}.js`),
  plugins: [
    vue(),
    vueJsx(),
  ],
})
