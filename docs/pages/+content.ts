import type { ContentConfig } from '@vike-vue-content/shared/types'
import highlight from 'vike-vue-content/comark/highlight'

/**
 * Markdown 渲染管线（comark 插件）
 *
 * 迁移前由 `@vunk/shared/vite/markdown` 手写 markdown-it 链路，
 * 现在只保留代码高亮；`:::demo` / `:::props` 由框架的 demo 机制与构建期生成的表格承担。
 */
export default {
  plugins: [
    highlight(),
  ],
} satisfies ContentConfig
