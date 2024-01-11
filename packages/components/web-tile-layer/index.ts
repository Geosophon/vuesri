import { App } from 'vue'
import VaWebTileLayer from './src/index.vue'
export * as __VaWebTileLayer from './src/types'
export * as _VaWebTileLayerCtx from './src/ctx'

VaWebTileLayer.install = (app: App): void => {
  app.component(VaWebTileLayer.name, VaWebTileLayer)
}
export {
  VaWebTileLayer,
}
export default VaWebTileLayer
