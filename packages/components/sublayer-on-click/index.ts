import { App } from 'vue'
import VaSublayerOnClick from './src/index.vue'
export * as __VaSublayerOnClick from './src/types'

VaSublayerOnClick.install = (app: App): void => {
  app.component(VaSublayerOnClick.name, VaSublayerOnClick)
}
export {
  VaSublayerOnClick,
}
export default VaSublayerOnClick
