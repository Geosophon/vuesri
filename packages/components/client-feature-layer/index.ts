import { App } from 'vue'
import VaClientFeatureLayer from './src/index.vue'
export * as __VaClientFeatureLayer from './src/types'
export * as _VaClientFeatureLayerCtx from './src/ctx'
VaClientFeatureLayer.install = (app: App): void => {
  app.component(VaClientFeatureLayer.name, VaClientFeatureLayer)
}
export {
  VaClientFeatureLayer,
}
export default VaClientFeatureLayer
