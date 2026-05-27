import { inject } from 'vue'
import type WMSLayer from '@arcgis/core/layers/WMSLayer'

export function useWmsLayer () {
  const layer = inject<WMSLayer>('vaWmsLayer')
  if (!layer) {
    throw new Error('The component which use useWmsLayer() must be in a WmsLayer component')
  }
  return layer
}
