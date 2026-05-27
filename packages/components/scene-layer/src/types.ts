import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'
import type SceneLayer from '@arcgis/core/layers/SceneLayer'
import type SceneView from '@arcgis/core/views/SceneView'

export type LoadEvent = {
  view: SceneView
  layer: SceneLayer
}

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: SceneLayer
  result: SceneViewGraphicHit | undefined
}

export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: SceneLayer
  result: SceneViewGraphicHit | undefined
}

export type OnClick = (e:ClickEvent) => ReturnVoid
export type OnPointerMove = (e:PointerMoveEvent) => ReturnVoid
export type OnLoad = (e:LoadEvent) => ReturnVoid
