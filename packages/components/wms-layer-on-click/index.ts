import { App } from 'vue'
import VaWmsLayerOnClick from './src/index.vue'
export * as __VaWmsLayerOnClick from './src/types'

VaWmsLayerOnClick.install = (app: App): void => {
  app.component(VaWmsLayerOnClick.name || 'VaWmsLayerOnClick', VaWmsLayerOnClick)
}
export {
  VaWmsLayerOnClick,
}
export default VaWmsLayerOnClick
