import ElmentPlus from 'element-plus'
import { VkClientOnly } from '@vunk/core/components/client-only'
import type { OnCreateAppSync } from 'vike-vue/types'

import { setDefaultTdtToken } from '@vuesri-core/shared/config/tdt'

import 'uno.css'

export const onCreateApp: OnCreateAppSync = (pageContext) => {
  const { app } = pageContext
  app.use(ElmentPlus)
  app.component('ClientOnly', VkClientOnly)

  // 天地图 tk 不写进源码：本地放 docs/.env.local，CI 走仓库 Secrets
  setDefaultTdtToken(import.meta.env.VITE_DEMO_TDT_TK ?? '')

  // 站点部署在 /vuesri/ 子路径下：vike 只在服务端用 vite base 推导出 pageContext._baseServer，
  // 这个值不会被序列化到客户端。于是所有“客户端才渲染”的 vike-vue-content <Link> 会退回 '/'
  // —— 最典型的就是窄屏抽屉里的侧边栏，点进去会跳到 geosophon.github.io/zh-CN/... 直接 404。
  // 这里用构建期常量补一次，服务端已有时不覆盖。
  const ctx = pageContext as unknown as { _baseServer?: string }
  if (!ctx._baseServer) {
    ctx._baseServer = import.meta.env.BASE_URL
  }
}
