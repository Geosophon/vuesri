import { App } from 'vue'
import VaSublayersProvider from './src/index.vue'
export * as __VaSublayersProvider from './src/types'

VaSublayersProvider.install = (app: App): void => {
  app.component(VaSublayersProvider.name, VaSublayersProvider)
}
export {
  VaSublayersProvider,
}
export default VaSublayersProvider
