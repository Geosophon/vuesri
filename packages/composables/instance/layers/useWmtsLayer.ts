import { inject } from 'vue'
import type WMTSLayer from '@arcgis/core/layers/WMTSLayer'

export function useWmtsLayer () {
  const layer = inject<WMTSLayer>('vaWmtsLayer')
  if (!layer) {
    throw new Error('The component which use useWmtsLayer() must be in a WmtsLayer component')
  }
  return layer
}
