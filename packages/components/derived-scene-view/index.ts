import { App } from 'vue'
import VaDerivedSceneView from './src/index.vue'
export * as __VaDerivedSceneView from './src/types'

VaDerivedSceneView.install = (app: App): void => {
  app.component(
    VaDerivedSceneView.name || 'VaDerivedSceneView',
    VaDerivedSceneView,
  )
}
export {
  VaDerivedSceneView,
}
export default VaDerivedSceneView
