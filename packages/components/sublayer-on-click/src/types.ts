
import { ReturnVoid } from '@vunk/core'
import { __VaView } from '@vuesri-core/components/view'
import type Graphic from '@arcgis/core/Graphic'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'
import type FeatureSet from '@arcgis/core/rest/support/FeatureSet'
import type View from '@arcgis/core/views/View'

export interface LoadEvent {
  view: View
}
export type OnLoad = (e: LoadEvent) => ReturnVoid

export type ClickEvent = __VaView.MitterEvents['click'] & {
  featureSet: FeatureSet
  layer: Sublayer
  result: Graphic | undefined
  
}
export type OnClick = (e: ClickEvent) => ReturnVoid

export {}
