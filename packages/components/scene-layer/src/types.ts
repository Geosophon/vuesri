import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'

export type LoadEvent = {
  view: __esri.SceneView
  layer: __esri.SceneLayer
}

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: __esri.SceneLayer
  result: __esri.GraphicHit | undefined
}

export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: __esri.SceneLayer
  result: __esri.GraphicHit | undefined
}

export type OnClick = (e:ClickEvent) => ReturnVoid
export type OnPointerMove = (e:PointerMoveEvent) => ReturnVoid
export type OnLoad = (e:LoadEvent) => ReturnVoid
