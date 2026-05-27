import { inject } from 'vue'
import type Graphic from '@arcgis/core/Graphic'

export function useGraphic () {
  const graphic = inject<Graphic>('vaGraphic')
  if (!graphic) {
    throw new Error('The component which use useGraphic() must be in a Graphic component')
  }
  return graphic
}
