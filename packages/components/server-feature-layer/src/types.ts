import { ReturnVoid } from '@vunk/core'
export * from '@vuesri-core/components/feature-layer/src/types'

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.FeatureLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid


