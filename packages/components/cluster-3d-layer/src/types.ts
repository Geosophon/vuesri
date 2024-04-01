import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'
import { ReturnVoid } from '@vunk/core'

export interface Cluster3DLayerProperties extends __esri.FeatureLayerProperties {



}

export interface FeatureReductionGridProperties {
  /**
   * 分割屏幕 [列，行]
   */
  size: [number, number]
}


export interface LoadEvent {
  layer: Cluster3DLayer
  view: __esri.SceneView
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

