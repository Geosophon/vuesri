import { App } from 'vue'
import VaWmtsLayer from './src/index.vue'
export * as __VaWmtsLayer from './src/types'
export * as _VaWmtsLayerCtx from './src/ctx'

VaWmtsLayer.install = (app: App): void => {
  app.component(VaWmtsLayer.name, VaWmtsLayer)
}
export {
  VaWmtsLayer,
}
export default VaWmtsLayer
