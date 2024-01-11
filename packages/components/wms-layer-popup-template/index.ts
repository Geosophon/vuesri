import { App } from 'vue'
import VaWmsLayerPopupTemplate from './src/index.vue'
export * as __VaWmsLayerPopupTemplate from './src/types'

VaWmsLayerPopupTemplate.install = (app: App): void => {
  app.component(VaWmsLayerPopupTemplate.name, VaWmsLayerPopupTemplate)
}
export {
  VaWmsLayerPopupTemplate,
}
export default VaWmsLayerPopupTemplate
