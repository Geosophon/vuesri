import { App } from 'vue'
import VaElevationLayer from './src/index.vue'
export * as __VaElevationLayer from './src/types'

VaElevationLayer.install = (app: App): void => {
  app.component(
    VaElevationLayer.name || 'VaElevationLayer',
    VaElevationLayer,
  )
}
export {
  VaElevationLayer,
}
export default VaElevationLayer
