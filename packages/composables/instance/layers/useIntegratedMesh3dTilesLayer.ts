import { inject } from 'vue'
import type IntegratedMesh3DTilesLayer from '@arcgis/core/layers/IntegratedMesh3DTilesLayer'

export function useIntegratedMesh3dTilesLayer () {
  const layer = inject<IntegratedMesh3DTilesLayer>('vaIntegratedMesh3dTilesLayer')
  if (!layer) {
    throw new Error('The component which use useIntegratedMesh3dTilesLayer() must be in a VaIntegratedMesh3dTilesLayer component')
  }
  return layer
}
