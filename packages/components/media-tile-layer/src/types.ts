import { __VaMediaLayer } from '@vuesri-core/components/media-layer'
import { ReturnVoid } from '@vunk/core'


export interface RequestTileParams {
  SERVICE: 'ZZTS'
  WIDTH: number
  HEIGHT: number
  SCALE: number
  SRS?: string // 'EPSG:4326'
  BBOX: __esri.Extent
  LAYER: string
}


export interface RequestTileResponse {
  elements: MediaTile[]
  zoom: number
  total?: number
}

export interface RequestCapabilitiesParams {
  REQUEST: 'GetCapabilities',
  SERVICE: 'ZZTS',
  LAYER: string
}

export interface RequestCapabilitiesResponse {
  name: string
  extent: __esri.ExtentProperties
  minScale: number
  maxScale: number
  sourceSpatialReference: __esri.SpatialReferenceProperties
  supportedStyles: string
}


export interface MediaTile {
  type: 'image' 
  url: string
  id: string
  extent: __esri.ExtentProperties
  image?: HTMLImageElement | string
}


export interface MediaTileLayer extends __esri.MediaLayer {
  capabilities: RequestCapabilitiesResponse
}

export interface LoadEvent extends __VaMediaLayer.LoadEvent {
  layer: MediaTileLayer
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

