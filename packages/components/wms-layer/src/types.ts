import { ReturnVoid } from '@vunk/core'
import type Extent from '@arcgis/core/geometry/Extent'
import type WMSLayer from '@arcgis/core/layers/WMSLayer'
import type View from '@arcgis/core/views/View'

export interface LoadEvent {
  view: View
  layer: WMSLayer
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export interface Layer extends WMSLayer {
  resourceInfo: {
    layers: ResourceInfoLayer[],
  }
}

export interface ResourceInfoLayer {

  extent: Extent,
  fullExtents: Extent[],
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


