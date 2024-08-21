
import { ReturnVoid } from '@vunk/core'


export interface SkzzVectorTileLayer extends __esri.VectorTileLayer {
  capabilitiesResponse: RequestCapabilitiesResponse
}


export type LoadEvent = {
  view: __esri.View,
  layer: SkzzVectorTileLayer,
}


export type OnLoad = (e:LoadEvent) => ReturnVoid


export interface MvtInfoBase {
  id: string
  source: string
  'source-layer': string
  type: 'symbol' | 'fill' | 'background' | 'circle' | 'fill-extrusion' | 'heatmap' | 'hillshade' | 'line' | 'raster' | 'custom' | 'sky'
}
export interface MvtInfoRaw extends MvtInfoBase {
  bbox: string
}
export interface MvtInfo extends MvtInfoBase { 
  bbox: __esri.Extent
}

export type RequestCapabilitiesResponse = MvtInfo




