import { App } from 'vue'
import VaSlice from './src/index.vue'
export * as __VaSlice from './src/types'

VaSlice.install = (app: App): void => {
  app.component(VaSlice.name, VaSlice)
}
export {
  VaSlice,
}
export default VaSlice
