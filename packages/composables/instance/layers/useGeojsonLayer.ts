import { inject } from 'vue'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'

export const useGeojsonLayer = () => {
  const layer = inject<GeoJSONLayer>('vaGeojsonLayer')
  if (!layer) {
    throw new Error('The component which use useGeojsonLayer() must be in a GeojsonLayer component')
  }
  return layer
}
