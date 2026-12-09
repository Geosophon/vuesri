import ElmentPlus from 'element-plus'
import { VkClientOnly } from '@vunk/core/components/client-only'
import type { OnCreateAppSync } from 'vike-vue/types'
import { setBaseServer } from 'vike-vue-content/shared/base'

import { setDefaultTdtToken } from '@vuesri-core/shared/config/tdt'

import 'uno.css'

export const onCreateApp: OnCreateAppSync = (pageContext) => {
  const { app } = pageContext
  app.use(ElmentPlus)
  app.component('ClientOnly', VkClientOnly)

  // 天地图 tk 不写进源码：本地放 docs/.env.local，CI 走仓库 Secrets
  setDefaultTdtToken(import.meta.env.VITE_DEMO_TDT_TK ?? '')

  // 站点部署在 /vuesri/ 子路径下，且 `clientRouting: false`：vike 只在服务端用 vite base
  // 推导出 `pageContext._baseServer`，这个值不会序列化到客户端。不补的话，客户端渲染的
  // `<Link>`（窄屏抽屉里的侧边栏、顶栏导航）会退回 '/'，跳到 geosophon.github.io/zh-CN/... 404；
  // 顶栏高亮也会因为 SSR 算的是 `/zh-CN/guide`、客户端算的是 `/vuesri/zh-CN/guide` 而对不上。
  // vike-vue-content 0.6.9 起用官方入口声明，服务端已有 `_baseServer` 时以服务端为准。
  setBaseServer(import.meta.env.BASE_URL)
}
