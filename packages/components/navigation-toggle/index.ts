import { App } from 'vue'
import VaNavigationToggle from './src/index.vue'
export * as __VaNavigationToggle from './src/types'

VaNavigationToggle.install = (app: App): void => {
  app.component(
    VaNavigationToggle.name || 'VaNavigationToggle',
    VaNavigationToggle,
  )
}
export {
  VaNavigationToggle,
}
export default VaNavigationToggle
