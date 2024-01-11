import { inject } from 'vue'

export function useMediaLayer () {
  const layer = inject<__esri.MediaLayer>('vaMediaLayer')
  if (!layer) {
    throw new Error('The component which use useMediaLayer() must be in a MediaLayer component')
  }
  return layer
}

