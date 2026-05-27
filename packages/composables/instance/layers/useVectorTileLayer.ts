import { inject } from 'vue'
import type VectorTileLayer from '@arcgis/core/layers/VectorTileLayer'

export function useVectorTileLayer () {
  const instance = inject<VectorTileLayer>('vaVectorTileLayer')
  if (!instance) {
    throw new Error('The component which use useVectorTileLayer() must be in a VectorTileLayer component')
  }
  return instance
}
