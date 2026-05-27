import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import { ReturnVoid } from '@vunk/core'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'
import type View from '@arcgis/core/views/View'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: GeoJSONLayer
  result: SceneViewGraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: GeoJSONLayer
  result: SceneViewGraphicHit | undefined
}
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view: View,
  layer: GeoJSONLayer
}

export type OnLoad = (e:LoadEvent) => ReturnVoid


