import { inject } from 'vue'

export function useSketchViewModel () {
  const instance = inject<__esri.SketchViewModel>('vaSketchViewModel')
  if (!instance) {
    throw new Error('The component which use useSketchViewModel() must be in a SketchViewModel component')
  }
  return instance
}
