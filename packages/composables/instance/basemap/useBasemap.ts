import { inject } from 'vue'
import type Basemap from '@arcgis/core/Basemap'

export function useBasemap () {
  const basemap = inject<Basemap>('vaBasemap')
  if (!basemap) {
    throw new Error('The component which use useBasemap() must be in <VaBasemap>')
  }
  return basemap
}

