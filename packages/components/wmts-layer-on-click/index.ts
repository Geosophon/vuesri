import { App } from 'vue'
import VaWmtsLayerOnClick from './src/index.vue'
export * as __VaWmtsLayerOnClick from './src/types'

VaWmtsLayerOnClick.install = (app: App): void => {
  app.component(VaWmtsLayerOnClick.name, VaWmtsLayerOnClick)
}
export {
  VaWmtsLayerOnClick,
}
export default VaWmtsLayerOnClick
