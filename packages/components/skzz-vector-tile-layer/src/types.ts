
import { ReturnVoid } from '@vunk/core'
import { __VaView } from '@vuesri-core/components/view'
import type Extent from '@arcgis/core/geometry/Extent'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type { RequestResponse } from '@arcgis/core/request/types'
import type View from '@arcgis/core/views/View'
import type VectorTileLayer from '@arcgis/core/layers/VectorTileLayer'

export interface SkzzVectorTileLayer extends VectorTileLayer {
  capabilitiesResponse: RequestCapabilitiesResponse
}


export type LoadEvent = {
  view: View,
  layer: SkzzVectorTileLayer,
}


export type OnLoad = (e:LoadEvent) => ReturnVoid


export type ClickEvent =  __VaView.MitterEvents['click'] & {  
  requestResponse?: RequestResponse<any>
}

export type OnClick = (e:ClickEvent) => ReturnVoid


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
  bbox: Polygon
  fullExtent: Extent
}

export type RequestCapabilitiesResponse = MvtInfo




