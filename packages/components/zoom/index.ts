import { App } from 'vue'
import VaZoom from './src/index.vue'
export * as __VaZoom from './src/types'

VaZoom.install = (app: App): void => {
  app.component(VaZoom.name, VaZoom)
}
export {
  VaZoom,
}
export default VaZoom
