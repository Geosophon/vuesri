import { inject } from 'vue'

export function useImageryLayer () {
  const layer = inject<__esri.ImageryLayer>('vaImageryLayer')
  if (!layer) {
    throw new Error('The component which use useImageryLayer() must be in a ImageryLayer component')
  }
  return layer
}
