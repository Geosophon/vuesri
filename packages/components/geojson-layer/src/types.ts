import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import { ReturnVoid } from '@vunk/core'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: __esri.GeoJSONLayer
  result: __esri.GraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: __esri.GeoJSONLayer
  result: __esri.GraphicHit | undefined
}
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.GeoJSONLayer
}

export type OnLoad = (e:LoadEvent) => ReturnVoid


