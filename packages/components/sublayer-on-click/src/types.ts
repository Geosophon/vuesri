
import { ReturnVoid } from '@vunk/core'
import { __VaView } from '@vuesri-core/components/view'
export interface LoadEvent {
  view: __esri.View
}
export type OnLoad = (e: LoadEvent) => ReturnVoid

export type ClickEvent = __VaView.MitterEvents['click'] & {
  featureSet: __esri.FeatureSet
  layer: __esri.Sublayer
  result: __esri.Graphic | undefined
  
}
export type OnClick = (e: ClickEvent) => ReturnVoid

export {}
