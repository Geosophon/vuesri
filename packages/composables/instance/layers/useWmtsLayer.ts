import { inject } from 'vue'

export function useWmtsLayer () {
  const layer = inject<__esri.WMTSLayer>('vaWmtsLayer')
  if (!layer) {
    throw new Error('The component which use useWmtsLayer() must be in a WmtsLayer component')
  }
  return layer
}
