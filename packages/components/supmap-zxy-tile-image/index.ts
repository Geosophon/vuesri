import { App } from 'vue'
import VaSupmapZxyTileImage from './src/index.vue'
export * as __VaSupmapZxyTileImage from './src/types'

VaSupmapZxyTileImage.install = (app: App): void => {
  app.component(
    VaSupmapZxyTileImage.name || 'VaSupmapZxyTileImage',
    VaSupmapZxyTileImage,
  )
}
export {
  VaSupmapZxyTileImage,
}
export default VaSupmapZxyTileImage
