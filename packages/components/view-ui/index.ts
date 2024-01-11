import { App } from 'vue'
import VaViewUi from './src/index.vue'
export * as __VaViewUi from './src/types'
export * as _VaViewUiCtx from './src/ctx'
export * as _VaViewUiUse from './src/use'

VaViewUi.install = (app: App): void => {
  app.component(VaViewUi.name, VaViewUi)
}
export {
  VaViewUi,
}
export default VaViewUi
