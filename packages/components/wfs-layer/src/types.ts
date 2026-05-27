
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import { ReturnVoid } from '@vunk/core'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type View from '@arcgis/core/views/View'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'

export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: WFSLayer
  result: SceneViewGraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: WFSLayer
  result: SceneViewGraphicHit | undefined
}

export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid

export type LoadEvent = {
  view: View,
  layer: WFSLayer
}

export type OnLoad = (e:LoadEvent) => ReturnVoid

export {}
