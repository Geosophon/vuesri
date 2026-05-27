import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'
import { ReturnVoid } from '@vunk/core'
import { __VaLayerHitEvents } from '@vuesri-core/components/layer-hit-events'
import type SceneView from '@arcgis/core/views/SceneView'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'
import type ClassBreaksRenderer from '@arcgis/core/renderers/ClassBreaksRenderer'
import type Graphic from '@arcgis/core/Graphic'
import type { GraphicsLayerProperties } from '@arcgis/core/layers/GraphicsLayer'

export interface Cluster3DLayerProperties extends GraphicsLayerProperties {
  source?: Graphic[]

   /**
   * sets the size of each clusters bounds
   */
  clusterRatio?: number
  /**
   * the scale to stop clustering at and just display single points
   */
  clusterToScale?: number

    /**
     * the min amount of points required in a cluster bounds to justify creating a cluster
     */
  clusterMinCount?: number



  clusterRenderer?: ClassBreaksRenderer
}



export interface ClickEvent extends __VaLayerHitEvents.ClickEvent {
  layer: Cluster3DLayer
  result: SceneViewGraphicHit | undefined
}
export interface PointerMoveEvent extends __VaLayerHitEvents.PointerMoveEvent {
  layer: Cluster3DLayer
  result: SceneViewGraphicHit | undefined
}
// handler
export type OnClick = (e: ClickEvent) => ReturnVoid
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid






export interface LoadEvent {
  layer: Cluster3DLayer
  view: SceneView
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

