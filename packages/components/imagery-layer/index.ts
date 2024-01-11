import { App } from 'vue'
import VaImageryLayer from './src/index.vue'
export * as __VaImageryLayer from './src/types'

VaImageryLayer.install = (app: App): void => {
  app.component(VaImageryLayer.name, VaImageryLayer)
}
export {
  VaImageryLayer,
}
export default VaImageryLayer
