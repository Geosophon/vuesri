import { inject } from 'vue'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'

export function useWfsLayer () {
  const layer = inject<WFSLayer>('vaWfsLayer')
  if (!layer) {
    throw new Error('The component which use useWfsLayer() must be in a WfsLayer component')
  }
  return layer
}
