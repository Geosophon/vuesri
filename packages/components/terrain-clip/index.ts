import { App } from 'vue'
import VaTerrainClip from './src/index.vue'
export * as __VaTerrainClip from './src/types'
export * from './src/core'

VaTerrainClip.install = (app: App): void => {
  app.component(VaTerrainClip.name || 'VaTerrainClip', VaTerrainClip)
}
export {
  VaTerrainClip,
}
export default VaTerrainClip
