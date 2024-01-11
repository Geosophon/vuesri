import { App } from 'vue'
import VaBuildingExplorer from './src/index.vue'
export * as __VaBuildingExplorer from './src/types'

VaBuildingExplorer.install = (app: App): void => {
  app.component(VaBuildingExplorer.name, VaBuildingExplorer)
}
export {
  VaBuildingExplorer,
}
export default VaBuildingExplorer
