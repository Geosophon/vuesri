import { App } from 'vue'
import VaWfsLayer from './src/index.vue'
export * as __VaWfsLayer from './src/types'

VaWfsLayer.install = (app: App): void => {
  app.component(VaWfsLayer.name, VaWfsLayer)
}
export {
  VaWfsLayer,
}
export default VaWfsLayer
