import { inject } from 'vue'

export function useVectorTileLayer () {
  const instance = inject<__esri.VectorTileLayer>('vaVectorTileLayer')
  if (!instance) {
    throw new Error('The component which use useVectorTileLayer() must be in a VectorTileLayer component')
  }
  return instance
}
