import { App } from 'vue'
import VaMapView from './src/index.vue'
export * as __VaMapView from './src/types'

export * as _VaMapViewCtx from './src/ctx'

VaMapView.install = (app: App): void => {
  app.component(VaMapView.name || 'VaMapView', VaMapView)
}
export {
  VaMapView,
}
export default VaMapView
