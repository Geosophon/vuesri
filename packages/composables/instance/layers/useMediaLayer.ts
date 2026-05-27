import { inject } from 'vue'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'

export function useMediaLayer () {
  const layer = inject<MediaLayer>('vaMediaLayer')
  if (!layer) {
    throw new Error('The component which use useMediaLayer() must be in a MediaLayer component')
  }
  return layer
}

