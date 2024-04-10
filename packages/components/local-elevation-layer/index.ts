import { App } from 'vue'
import VaLocalElevationLayer from './src/index.vue'
export * as __VaLocalElevationLayer from './src/types'
export * from './src/core'

VaLocalElevationLayer.install = (app: App): void => {
  app.component(
    VaLocalElevationLayer.name || 'VaLocalElevationLayer',
    VaLocalElevationLayer,
  )
}
export {
  VaLocalElevationLayer,
}
export default VaLocalElevationLayer
