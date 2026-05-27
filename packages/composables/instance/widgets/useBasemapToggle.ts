import { inject } from 'vue'
import type BasemapToggle from '@arcgis/core/widgets/BasemapToggle'

export function useBasemapToggle () {
  const basemapToggle = inject<BasemapToggle>('vaBasemapToggle')
  if (!basemapToggle) {
    throw new Error('The component which use useBasemapToggle() must be in <VaBasemapToggle>')
  }
  return basemapToggle
}

