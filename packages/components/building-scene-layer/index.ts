import { App } from 'vue'
import VaBuildingSceneLayer from './src/index.vue'
export * as __VaBuildingSceneLayer from './src/types'

VaBuildingSceneLayer.install = (app: App): void => {
  app.component(VaBuildingSceneLayer.name, VaBuildingSceneLayer)
}
export {
  VaBuildingSceneLayer,
}
export default VaBuildingSceneLayer
