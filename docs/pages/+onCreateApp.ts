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
}
