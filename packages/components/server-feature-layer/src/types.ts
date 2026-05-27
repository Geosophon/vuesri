import { ReturnVoid } from '@vunk/core'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type View from '@arcgis/core/views/View'

export * from '@vuesri-core/components/feature-layer/src/types'

export type LoadEvent = {
  view: View,
  layer: FeatureLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid


