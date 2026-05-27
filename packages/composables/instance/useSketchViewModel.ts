import { inject } from 'vue'
import type SketchViewModel from '@arcgis/core/widgets/Sketch/SketchViewModel'

export function useSketchViewModel () {
  const instance = inject<SketchViewModel>('vaSketchViewModel')
  if (!instance) {
    throw new Error('The component which use useSketchViewModel() must be in a SketchViewModel component')
  }
  return instance
}
