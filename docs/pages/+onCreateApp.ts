import ElmentPlus from 'element-plus'
import { VkClientOnly } from '@vunk/core/components/client-only'
import type { OnCreateAppSync } from 'vike-vue/types'

import 'uno.css'
import '#/src/styles'


// esriConfig.assetsPath = import.meta.env.VITE_BASE_URL + '/Esri'


export const onCreateApp: OnCreateAppSync = (pageContext) => {
  const { app } = pageContext 
  app.use(ElmentPlus)
  app.component('ClientOnly', VkClientOnly)

}

