import { inject } from 'vue'

export function useIntegratedMesh3dTilesLayer () {
  const layer = inject<__esri.IntegratedMesh3DTilesLayer>('vaIntegratedMesh3dTilesLayer')
  if (!layer) {
    throw new Error('The component which use useIntegratedMesh3dTilesLayer() must be in a VaIntegratedMesh3dTilesLayer component')
  }
  return layer
}
