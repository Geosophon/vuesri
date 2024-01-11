import { App } from 'vue'
import VaMediaLayer from './src/index.vue'
export * as __VaMediaLayer from './src/types'

VaMediaLayer.install = (app: App): void => {
  app.component(VaMediaLayer.name, VaMediaLayer)
}
export {
  VaMediaLayer,
}
export default VaMediaLayer
