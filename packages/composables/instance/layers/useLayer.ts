import { inject } from 'vue'
import type ElevationLayer from '@arcgis/core/layers/ElevationLayer'
import type Layer from '@arcgis/core/layers/Layer'

export function useLayer () {
  const layer = inject<Layer>('vaLayer')
  if (!layer) {
    throw new Error('The component which use useLayer() must be in a Layer component')
  }
  return layer
}

// provide('vaElevationLayer', layer)
export function useElevationLayer () {
  const layer = inject<ElevationLayer>('vaElevationLayer')
  if (!layer) {
    throw new Error('The component which use useElevationLayer() must be in a ElevationLayer component')
  }
  return layer
}
