import { App } from 'vue'
import VaSkzzVectorTileLayer from './src/index.vue'
export * as __VaSkzzVectorTileLayer from './src/types'

VaSkzzVectorTileLayer.install = (app: App): void => {
  app.component(
    VaSkzzVectorTileLayer.name || 'VaSkzzVectorTileLayer',
    VaSkzzVectorTileLayer,
  )
}
export {
  VaSkzzVectorTileLayer,
}
export default VaSkzzVectorTileLayer
