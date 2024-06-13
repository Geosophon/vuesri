import { inject } from 'vue'

export function useParentView () {
  const view = inject<__esri.View>('vaParentView')
  if (!view) {
    throw new Error('No parent view provided')
  }
  return view
}
