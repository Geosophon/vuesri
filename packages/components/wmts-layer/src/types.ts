import { ReturnVoid } from '@vunk/core'

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.WMTSLayer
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
  extend?: __esri.Extent
}
export type OnLoad = (e:LoadEvent) => ReturnVoid

