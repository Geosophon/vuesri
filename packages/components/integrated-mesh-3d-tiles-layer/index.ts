import { App } from 'vue'
import VaIntegratedMesh3dTilesLayer from './src/index.vue'
export * as __VaIntegratedMesh3dTilesLayer from './src/types'

VaIntegratedMesh3dTilesLayer.install = (app: App): void => {
  app.component(
    VaIntegratedMesh3dTilesLayer.name || 'VaIntegratedMesh3dTilesLayer',
    VaIntegratedMesh3dTilesLayer,
  )
}
export {
  VaIntegratedMesh3dTilesLayer,
}
export default VaIntegratedMesh3dTilesLayer
