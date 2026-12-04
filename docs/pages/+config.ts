import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'
import { defineTheme } from 'vike-vue-content/theme'
import Layout from './+Layout.vue'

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
  extends: [vikeVue, vikeVueContent],

  Layout,
  theme: 'vuesri',
  themes: [vuesri],
} satisfies Config
