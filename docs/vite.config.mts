import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vike from 'vike/plugin'

import { AliasOptions, UserConfig, defineConfig, loadEnv } from 'vite'
import { unocssPreferences } from '@lib-env/app-utils'
import { appRoot, srcRoot } from './path.config'

import path from 'path'

// import Inspect from 'vite-plugin-inspect'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
import { createMarkdownPlugin } from '@vunk/shared/vite/markdown'
import { docRoot, packagesDir } from '@lib-env/path'

const alias: AliasOptions = [
  {
    find: '#s',
    replacement: srcRoot,
  },
  {
    find: '#r',
    replacement: path.resolve(appRoot,'./renderer'),
  },
  {
    find: '#p',
    replacement: path.resolve(appRoot,'./pages'),
  },
  {
    find: '#e',
    replacement: path.resolve(appRoot,'./examples'),
  },
  {
    find: 'esri/',
    replacement: '@arcgis/core/',
  },

  {
    find: '#',
    replacement: path.resolve(appRoot),
  },
]


export default defineConfig(async ({ mode }) => {

  const env = loadEnv(mode, process.cwd()) as unknown as ImportMetaEnv
  const base = env.VITE_BASE_URL + '/'

  const config: UserConfig = {
    base,
    resolve: {
      alias,
    },
    
    server: {
      port: 9995,
      proxy: {
        // ref: https://cn.vitejs.dev/config/server-options#server-proxy
        '^/sandcastle/.*': {
          target: 'https://sandcastle.cesium.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/sandcastle/, ''),
        },

        '^/test-api/.*': {
          target: 'http://t1.zjsophon.com:10000/zz/zz-mapServer/proxy/mapServer',
          changeOrigin: true,

          rewrite: (path) => path.replace(/^\/test-api/, ''),
        },
      },
    },
    ssr: {
      noExternal: [
        '@vuesri-core/**',
        '@arcgis/core/**',
        '@vunk/skzz/**',
        '@skzz/platform/**',
        'esri/**',
        '@vunk/gsap/**',
      ],
    
    },
    build: {
      target: ['esnext'],
    },
    
    plugins: [
      
      vike({
        prerender: true, 
      }),

      unocssPreferences(),
      
      vue({
        include: [/\.vue$/, /\.md$/],
      }),
      vueJsx({}),
      await createMarkdownPlugin({
        base,
        demoContainerPluginSettings: {
          root: path.resolve(docRoot, './examples'),
          globSource: '**/*.vue',
        },
        sourceContainerPluginSettings: {
          root: packagesDir,
        },
      }),





      Components({
        resolvers: [
          IconsResolver(),
        ],
      }),

      Icons(),
      // Inspect(),
    ],
    // We manually add a list of dependencies to be pre-bundled, in order to avoid a page reload at dev start which breaks vike's CI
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
  }
  return config
})
