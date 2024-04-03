import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'
import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'

export interface Cluster3DLayerProperties extends __esri.GraphicsLayerProperties {
  source?: __esri.Graphic[]

}



export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: Cluster3DLayer
  result: __esri.GraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: Cluster3DLayer
  result: __esri.GraphicHit | undefined
}
// handler
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid






export interface LoadEvent {
  layer: Cluster3DLayer
  view: __esri.SceneView
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

