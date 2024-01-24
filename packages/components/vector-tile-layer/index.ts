import { App } from 'vue'
import VaVectorTileLayer from './src/index.vue'
export * as __VaVectorTileLayer from './src/types'

VaVectorTileLayer.install = (app: App): void => {
  app.component(VaVectorTileLayer.name, VaVectorTileLayer)
}
export {
  VaVectorTileLayer,
}
export default VaVectorTileLayer
