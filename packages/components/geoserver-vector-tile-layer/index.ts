import { App } from 'vue'
import VaGeoserverVectorTileLayer from './src/index.vue'
export * as __VaGeoserverVectorTileLayer from './src/types'

VaGeoserverVectorTileLayer.install = (app: App): void => {
  app.component(VaGeoserverVectorTileLayer.name, VaGeoserverVectorTileLayer)
}
export {
  VaGeoserverVectorTileLayer,
}
export default VaGeoserverVectorTileLayer
