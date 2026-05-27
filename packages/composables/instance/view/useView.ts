import { inject } from 'vue'
import type View from '@arcgis/core/views/View'

export function useView () {
  const view = inject<View>('vaView')
  if (!view) {
    throw new Error('The component which use useView() must be in a View component')
  }
  return view
}
