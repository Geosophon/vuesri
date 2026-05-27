import { ReturnVoid } from '@vunk/core'
import type Extent from '@arcgis/core/geometry/Extent'
import type WMTSLayer from '@arcgis/core/layers/WMTSLayer'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  layer: WMTSLayer
}


export interface ReplaceTileMatrixTag {
  TileMatrixSet: Element;
  TileMatrixSetLink: Element;
}

export interface OverwriteCapabilities {
  replaceTileMatrixSets: {
    find: string,
    replacement: 'PM'
  }[]
  extend?: Extent
}
export type OnLoad = (e:LoadEvent) => ReturnVoid

