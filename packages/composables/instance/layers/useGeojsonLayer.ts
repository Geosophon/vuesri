import { inject } from 'vue'

export const useGeojsonLayer = () => {
  const layer = inject<__esri.GeoJSONLayer>('vaGeojsonLayer')
  if (!layer) {
    throw new Error('The component which use useGeojsonLayer() must be in a GeojsonLayer component')
  }
  return layer
}
