import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { definePackageBuild } from '@lib-env/build-utils'

/**
 * ArcGIS 门面包
 *
 * 版本化子入口（4.23 / 4.24 / 4.29 / 4.32 / legacy）是给旧版本 SDK 补齐 API 的隔离层，
 * 产物路径与迁移前一致：dist/arcgis/<version>/index.js
 */
export default definePackageBuild({
  root: __dirname,
  outDir: path.resolve(__dirname, '../../dist/arcgis'),
  entries: [
    '**/index.ts',
  ],
  plugins: [
    vue(),
    vueJsx(),
  ],
})
