import { __VaMediaLayer } from '@vuesri-core/components/media-layer'
import { ReturnVoid } from '@vunk/core'


export interface RequestBody {
  SERVICE: 'ZZTS'
  WIDTH: number
  HEIGHT: number
  SCALE: number
  SRS?: string // 'EPSG:4326'
  BBOX: __esri.Extent
  LAYER: string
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
  image?: HTMLImageElement | string
}

export interface LoadEvent extends __VaMediaLayer.LoadEvent {}

export type OnLoad = (e: LoadEvent) => ReturnVoid

