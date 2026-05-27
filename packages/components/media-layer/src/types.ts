import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import type View from '@arcgis/core/views/View'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'
import type { SceneViewMediaHit } from '@arcgis/core/views/types'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: MediaLayer
  result: SceneViewMediaHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: MediaLayer
  result: SceneViewMediaHit | undefined
}

export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export interface LoadEvent  {
  layer: MediaLayer
  view: View
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {}
