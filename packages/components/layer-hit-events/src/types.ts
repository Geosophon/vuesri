import { __VaView } from '@vuesri-core/components/view'
import { ReturnVoid } from '@vunk/core'

export type LayerBaseEvent = {
  result: __esri.GraphicHit | __esri.MediaHit | undefined
  layer: __esri.FeatureLayer | __esri.GeoJSONLayer | __esri.GraphicsLayer | __esri.MediaLayer | __esri.WFSLayer | __esri.SceneLayer
}
export type ClickEvent = __VaView.MitterEvents['click'] & LayerBaseEvent
export type PointerMoveEvent = __VaView.MitterEvents['pointer-move'] & LayerBaseEvent

export type OnClick = (e:ClickEvent) => ReturnVoid
export type OnPointerMove = (e:PointerMoveEvent) => ReturnVoid
