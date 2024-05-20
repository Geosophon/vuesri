import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: __esri.MediaLayer
  result: __esri.MediaHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: __esri.MediaLayer
  result: __esri.MediaHit | undefined
}

export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export interface LoadEvent  {
  layer: __esri.MediaLayer
  view: __esri.View
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {}
