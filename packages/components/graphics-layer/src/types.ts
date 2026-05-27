import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type View from '@arcgis/core/views/View'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: GraphicsLayer
  result: SceneViewGraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: GraphicsLayer
  result: SceneViewGraphicHit | undefined
}
// handler
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view:View,
  layer: GraphicsLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
