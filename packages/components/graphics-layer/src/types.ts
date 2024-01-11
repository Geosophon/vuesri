import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: __esri.GraphicsLayer
  result: __esri.GraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: __esri.GraphicsLayer
  result: __esri.GraphicHit | undefined
}
// handler
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view:__esri.View,
  layer: __esri.GraphicsLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
