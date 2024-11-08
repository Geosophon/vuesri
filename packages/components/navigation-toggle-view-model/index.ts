import { App } from 'vue'
import VaNavigationToggleViewModel from './src/index.vue'
export * as __VaNavigationToggleViewModel from './src/types'

VaNavigationToggleViewModel.install = (app: App): void => {
  app.component(
    VaNavigationToggleViewModel.name || 'VaNavigationToggleViewModel',
    VaNavigationToggleViewModel
  )
}
export {
  VaNavigationToggleViewModel,
}
export default VaNavigationToggleViewModel
