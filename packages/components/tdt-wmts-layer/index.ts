import { App } from 'vue'
import VaTdtWmtsLayer from './src/index.vue'
export * as __VaTdtWmtsLayer from './src/types'

VaTdtWmtsLayer.install = (app: App): void => {
  app.component(VaTdtWmtsLayer.name, VaTdtWmtsLayer)
}
export {
  VaTdtWmtsLayer,
}
export default VaTdtWmtsLayer
