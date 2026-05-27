import { inject } from 'vue'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'

export function useGraphicsLayer () {
  const layer = inject<GraphicsLayer>('vaGraphicsLayer')
  if (!layer) {
    throw new Error('The component which use useGraphicsLayer() must be in a GraphicsLayer component')
  }
  return layer
}
