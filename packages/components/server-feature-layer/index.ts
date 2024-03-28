import { App } from 'vue'
import VaServerFeatureLayer from './src/index.vue'
export * as __VaServerFeatureLayer from './src/types'
export * as _VaServerFeatureLayerCtx from './src/ctx'

VaServerFeatureLayer.install = (app: App): void => {
  app.component(
    VaServerFeatureLayer.name || 'VaServerFeatureLayer', VaServerFeatureLayer,
  )
}
export {
  VaServerFeatureLayer,
}
export default VaServerFeatureLayer
