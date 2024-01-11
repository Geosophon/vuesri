import { App } from 'vue'
import VaGraphicHitEvents from './src/index.vue'
export * as __VaGraphicHitEvents from './src/types'
export * as _VaGraphicHitEventsCtx from './src/ctx'

VaGraphicHitEvents.install = (app: App): void => {
  app.component(VaGraphicHitEvents.name, VaGraphicHitEvents)
}
export {
  VaGraphicHitEvents,
}
export default VaGraphicHitEvents
