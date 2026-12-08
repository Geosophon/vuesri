import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'
import { defineTheme } from 'vike-vue-content/theme'

const vuesri = defineTheme({
  name: 'vuesri',
  radius: '0.5rem',
  light: { primary: '#0e7490', neutral: 'slate' },
  dark: { primary: '#22d3ee', neutral: 'slate' },
})

// https://vike.dev/config
export default {
  title: '@vuesri/core',
  description: 'Vuesri - 基于 ArcGIS 的 Vue3 地图组件库',
  prerender: true,
  // 文档站走整页跳转：页面数据（content index）依赖 node:fs，
  // 开启客户端路由会把 `+data` 打进客户端包，构建期即失败。
  clientRouting: false,
  // 注意：不要在这里再写 `Layout` —— vike-vue 的 Layout 是 cumulative 配置，
  // +Layout.vue 已经按文件约定挂载一次，再显式传一次会把顶栏渲染两遍。
  extends: [vikeVue, vikeVueContent],

  theme: 'vuesri',
  themes: [vuesri],

  // 顶栏数据：docs 页由 `docs` 配置的 data 自带；落地页这类没有 docs 配置的页面
  // 由框架的 onCreatePageContext 按这里注入 pageContext.headerNav（vike-vue-content 0.6.8+）。
  headerNav: {
    collection: 'zh-CN',
    contentDir: 'content',
    base: '/zh-CN',
  },

  // 框架的 data() 每次请求都会把 demos 全量 shiki 高亮，68 个页面并发预渲染时
  // 单次 data() 很容易超过 vike 默认的 30s 警告 / 2min 报错阈值（CI 机器更慢）。
  hooksTimeout: {
    data: { warning: 90_000, error: 15 * 60_000 },
    onBeforeRender: { warning: 90_000, error: 15 * 60_000 },
  },
} satisfies Config
