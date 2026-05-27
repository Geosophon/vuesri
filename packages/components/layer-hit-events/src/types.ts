import { __VaView } from '@vuesri-core/components/view'
import { ReturnVoid } from '@vunk/core'
import type SceneLayer from '@arcgis/core/layers/SceneLayer'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type { SceneViewMediaHit, SceneViewGraphicHit } from '@arcgis/core/views/types'

export type LayerBaseEvent = {
  result: SceneViewGraphicHit | SceneViewMediaHit | undefined
  layer: FeatureLayer | GeoJSONLayer | GraphicsLayer | MediaLayer | WFSLayer | SceneLayer
}
export type ClickEvent = __VaView.MitterEvents['click'] & LayerBaseEvent
export type PointerMoveEvent = __VaView.MitterEvents['pointer-move'] & LayerBaseEvent

export type OnClick = (e:ClickEvent) => ReturnVoid
export type OnPointerMove = (e:PointerMoveEvent) => ReturnVoid
