import { App } from 'vue'
import VaSketchViewModel from './src/index.vue'
export * as __VaSketchViewModel from './src/types'

VaSketchViewModel.install = (app: App): void => {
  app.component(
    VaSketchViewModel.name || 'VaSketchViewModel',
    VaSketchViewModel,
  )
}
export {
  VaSketchViewModel,
}
export default VaSketchViewModel
