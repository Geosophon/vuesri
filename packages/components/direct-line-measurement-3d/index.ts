import { App } from 'vue'
import VaDirectLineMeasurement3d from './src/index.vue'
export * as __VaDirectLineMeasurement3d from './src/types'

VaDirectLineMeasurement3d.install = (app: App): void => {
  app.component(
    VaDirectLineMeasurement3d.name || 'VaDirectLineMeasurement3d',
    VaDirectLineMeasurement3d,
  )
}
export {
  VaDirectLineMeasurement3d,
}
export default VaDirectLineMeasurement3d
