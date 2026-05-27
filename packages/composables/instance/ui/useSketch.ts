import { inject } from 'vue'
import type Sketch from '@arcgis/core/widgets/Sketch'

export function useSketch () {
  const instance = inject<Sketch>('vaSketch')
  if (!instance) {
    throw new Error('The component which use useSketch() must be in a Sketch component')
  }
  return instance
}
