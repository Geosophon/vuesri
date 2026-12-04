import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vike from 'vike/plugin'
import { type AliasOptions, type UserConfig, defineConfig, loadEnv } from 'vite'
import { appRoot } from './path.config'

import path from 'node:path'

import Inspect from 'vite-plugin-inspect'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
import unocss from 'unocss/vite'

/**
 * 文档站构建配置
 *
 * Markdown 渲染、路由、侧边栏、TOC、搜索、demo 注册全部由 `vike-vue-content` 的
 * Vike Config Extension 提供（见 pages/+config.ts），这里只保留站点自身的部分：
 * 别名、base、arcgis 相关的 SSR 处理，以及示例里用到的图标/组件自动导入。
 */
const alias: AliasOptions = [
  {
    find: '#p',
    replacement: path.resolve(appRoot, './pages'),
  },
  {
    find: '#e',
    replacement: path.resolve(appRoot, './demos'),
  },
  {
    find: '#',
    replacement: appRoot,
  },
  {
    find: 'esri/',
    replacement: '@arcgis/core/',
  },
  {
    find: 'crypto',
    replacement: 'crypto-browserify',
  },
]

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd()) as unknown as ImportMetaEnv
  const base = `${env.VITE_BASE_URL ?? ''}/`

  const config: UserConfig = {
    base,
    resolve: {
      alias,
    },
    server: {
      port: 9995,
    },
    ssr: {
      // 只保留框架包与文档站自身的预渲染需要；@arcgis/core 等浏览器专用重量级依赖
      // 不进 SSR 打包（demo 全部 `:ssr='false'`，预渲染阶段不会执行到它们）。
      noExternal: ['vike-vue-content'],
    },
    build: {
      target: ['esnext'],
    },
    plugins: [
      vike({
        prerender: true,
      }),
      vue({
        include: [/\.vue$/],
      }),
      vueJsx({}),
      unocss(),
      Components({
        resolvers: [IconsResolver()],
      }),
      Icons(),
      Inspect(),
    ],
    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
        define: {
          global: 'globalThis',
        },
        supported: {
          bigint: true,
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern',
        },
      },
    },
  }

  return config
})
