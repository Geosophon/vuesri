import { inject } from 'vue'
import type View from '@arcgis/core/views/View'

export function useParentView () {
  const view = inject<View>('vaParentView')
  if (!view) {
    throw new Error('No parent view provided')
  }
  return view
}
