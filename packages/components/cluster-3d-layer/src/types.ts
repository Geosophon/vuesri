import { Cluster3DLayer, FeatureReductionGrid } from '@vuesri-core/components/cluster-3d-layer'
import { ReturnVoid } from '@vunk/core'

export interface Cluster3DLayerProperties extends __esri.FeatureLayerProperties {
 
  view?: __esri.SceneView 
  /**
   * 是否开启自定义聚合
   */
  customFeatureReduction?: FeatureReductionGrid

  /**
   * 聚合图层
   */
  clusterLayer?: __esri.GraphicsLayer

}

export interface FeatureReductionGridProperties {
  /**
   * 分割屏幕 [列，行]
   */
  size: [number, number]
}

export interface FeatureReductionGridItem {

  row: number,
  col: number,

  screenPoints: [
    /* left top */
    __esri.ScreenPoint,
    /* right bottom */
    __esri.ScreenPoint,
  ]

  /**
   * 聚合之后的 Graphic
   */
  graphic: __esri.Graphic
  
  /**
   * 当前网格的范围
   */
  extent: __esri.Extent
  /**
   * 当前网格内的要素
   */
  features: __esri.Graphic[]

}


export interface LoadEvent {
  layer: Cluster3DLayer
  view: __esri.SceneView
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

