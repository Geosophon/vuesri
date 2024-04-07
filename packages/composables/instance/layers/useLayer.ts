import { inject } from 'vue'

export function useLayer () {
  const layer = inject<__esri.Layer>('vaLayer')
  if (!layer) {
    throw new Error('The component which use useLayer() must be in a Layer component')
  }
  return layer
}

// provide('vaElevationLayer', layer)
export function useElevationLayer () {
  const layer = inject<__esri.ElevationLayer>('vaElevationLayer')
  if (!layer) {
    throw new Error('The component which use useElevationLayer() must be in a ElevationLayer component')
  }
  return layer
}
