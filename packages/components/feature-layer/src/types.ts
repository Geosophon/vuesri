import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import { ReturnVoid } from '@vunk/core'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type View from '@arcgis/core/views/View'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: FeatureLayer
  result: SceneViewGraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: FeatureLayer
  result: SceneViewGraphicHit | undefined
}
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view: View,
  layer: FeatureLayer
}
export type ChangeEvent = {
  view: View,
  layer: FeatureLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
export type OnChange = (e: ChangeEvent) => ReturnVoid

export type MitterEvents = {
  change: ChangeEvent
}
