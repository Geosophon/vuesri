import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import { ReturnVoid } from '@vunk/core'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: __esri.FeatureLayer
  result: __esri.GraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: __esri.FeatureLayer
  result: __esri.GraphicHit | undefined
}
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.FeatureLayer
}
export type ChangeEvent = {
  view: __esri.View,
  layer: __esri.FeatureLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
export type OnChange = (e: ChangeEvent) => ReturnVoid

export type MitterEvents = {
  change: ChangeEvent
}
