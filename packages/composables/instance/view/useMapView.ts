import { inject } from 'vue'
import type MapView from '@arcgis/core/views/MapView'

export function useMapView () {
  const view = inject<MapView>('vaMapView')
  if (!view) {
    throw new Error('The component which use useMapView() must be in <VaSceneView>')
  }
  return view
}
