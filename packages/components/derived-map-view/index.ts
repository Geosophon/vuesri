import { App } from 'vue'
import VaDerivedMapView from './src/index.vue'
export * as __VaDerivedMapView from './src/types'

VaDerivedMapView.install = (app: App): void => {
  app.component(
    VaDerivedMapView.name || 'VaDerivedMapView',
    VaDerivedMapView,
  )
}
export {
  VaDerivedMapView,
}
export default VaDerivedMapView
