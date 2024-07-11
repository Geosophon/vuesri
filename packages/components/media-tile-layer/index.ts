import { App } from 'vue'
import VaMediaTileLayer from './src/index.vue'
export * as __VaMediaTileLayer from './src/types'

VaMediaTileLayer.install = (app: App): void => {
  app.component(
    VaMediaTileLayer.name || 'VaMediaTileLayer',
    VaMediaTileLayer,
  )
}
export {
  VaMediaTileLayer,
}
export default VaMediaTileLayer
