import { App } from 'vue'
import VaLayerHitEvents from './src/index.vue'
export * as __VaLayerHitEvents from './src/types'
export * as _VaLayerHitEventsCtx from './src/ctx'

VaLayerHitEvents.install = (app: App): void => {
  app.component(VaLayerHitEvents.name, VaLayerHitEvents)
}
export {
  VaLayerHitEvents,
}
export default VaLayerHitEvents
