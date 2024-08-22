import { App } from 'vue'
import VaVectorTileLayer from './src/index.vue'
export * as __VaVectorTileLayer from './src/types'

export * as _VaVectorTileLayerCtx from './src/ctx'

VaVectorTileLayer.install = (app: App): void => {
  app.component(VaVectorTileLayer.name || 'VaVectorTileLayer', VaVectorTileLayer)
}
export {
  VaVectorTileLayer,
}
export default VaVectorTileLayer
