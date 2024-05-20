import { App } from 'vue'
import VaMediaLayer from './src/index.vue'
export * as __VaMediaLayer from './src/types'
export * as _VaMediaLayerCtx from './src/ctx'

VaMediaLayer.install = (app: App): void => {
  app.component(VaMediaLayer.name || 'VaMediaLayer', VaMediaLayer)
}
export {
  VaMediaLayer,
}
export default VaMediaLayer
