import { inject } from 'vue'
import type ImageryLayer from '@arcgis/core/layers/ImageryLayer'

export function useImageryLayer () {
  const layer = inject<ImageryLayer>('vaImageryLayer')
  if (!layer) {
    throw new Error('The component which use useImageryLayer() must be in a ImageryLayer component')
  }
  return layer
}
