import { inject } from 'vue'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'

export function useFeatureLayer () {
  const layer = inject<FeatureLayer>('vaFeatureLayer')
  if (!layer) {
    throw new Error('The component which use useFeatureLayer() must be in a FeatureLayer component')
  }
  return layer
}
