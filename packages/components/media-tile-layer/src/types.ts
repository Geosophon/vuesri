import { __VaMediaLayer } from '@vuesri-core/components/media-layer'
import { ReturnVoid } from '@vunk/core'


export interface RequestBody {
  layerName: string
  extent: __esri.Extent
  width: number
  height: number
  scale: number
}


export interface RequestResponse {
  elements: MediaTile[]
  zoom: number
  total?: number
}

export interface MediaTile {
  type: 'image' 
  url: string
  id: string
  extent: __esri.ExtentProperties
}

export interface LoadEvent extends __VaMediaLayer.LoadEvent {}

export type OnLoad = (e: LoadEvent) => ReturnVoid

