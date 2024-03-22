import { App } from 'vue'
import VaAreaMeasurement3d from './src/index.vue'
export * as __VaAreaMeasurement3d from './src/types'

VaAreaMeasurement3d.install = (app: App): void => {
  app.component(
    VaAreaMeasurement3d.name || 'VaAreaMeasurement3d', VaAreaMeasurement3d,
  )
}
export {
  VaAreaMeasurement3d,
}
export default VaAreaMeasurement3d
