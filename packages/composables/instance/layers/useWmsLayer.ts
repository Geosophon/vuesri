import { inject } from 'vue'

export function useWmsLayer () {
  const layer = inject<__esri.WMSLayer>('vaWmsLayer')
  if (!layer) {
    throw new Error('The component which use useWmsLayer() must be in a WmsLayer component')
  }
  return layer
}
