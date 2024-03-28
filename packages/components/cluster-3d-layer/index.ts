import { App } from 'vue'
import VaCluster3dLayer from './src/index.vue'
export * as __VaCluster3dLayer from './src/types'

export * from './src/core'


VaCluster3dLayer.install = (app: App): void => {
  app.component(
    VaCluster3dLayer.name || 'VaCluster3dLayer',
    VaCluster3dLayer,
  )
}
export {
  VaCluster3dLayer,
}
export default VaCluster3dLayer
