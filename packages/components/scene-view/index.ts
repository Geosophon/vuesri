import { App } from 'vue'
import VaSceneView from './src/index.vue'
export * as __VaSceneView from './src/types'

export * as _VaSceneViewCtx from './src/ctx'

VaSceneView.install = (app: App): void => {
  app.component(VaSceneView.name || 'VaSceneView', VaSceneView)
}
export {
  VaSceneView,
}
export default VaSceneView
