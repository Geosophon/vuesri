import { ReturnVoid } from '@vunk/core'

export interface LoadEvent {
  view: __esri.View
  layer: __esri.WMSLayer
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export interface Layer extends __esri.WMSLayer {
  resourceInfo: {
    layers: ResourceInfoLayer[],
  }
}

export interface ResourceInfoLayer {

  extent: __esri.Extent,
  fullExtents: __esri.Extent[],
  id: number,
  maxScale: number,
  minScale: number,
  name: string,
  parentLayerId: number,
  queryable: boolean,
  spatialReferences: number[],
  title: string

  /* [TODO] 未知类型 */
  dimensions: any[],
  sublayers: any,
}


