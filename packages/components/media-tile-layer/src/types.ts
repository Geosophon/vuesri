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
}

export interface RequestCapabilitiesParams {
  REQUEST: 'GetCapabilities',
  SERVICE: 'ZZTS',
  LAYER: string
}

export interface RequestCapabilitiesResponse {
  name: string
  extent: __esri.Extent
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

  /**
   * @deprecated
   * please use `capabilitiesResponse` instead
   */
  capabilities: RequestCapabilitiesResponse

  capabilitiesResponse: RequestCapabilitiesResponse
}


export type RequestEvent = RequestTileResponse
export type OnRequest = (e: RequestEvent) => ReturnVoid

export interface LoadEvent extends __VaMediaLayer.LoadEvent {
  layer: MediaTileLayer
}

export type OnLoad = (e: LoadEvent) => ReturnVoid

export type ClickEvent = __VaMediaLayer.ClickEvent
export type OnClick = (e: ClickEvent) => ReturnVoid

export type PointerMoveEvent = __VaMediaLayer.PointerMoveEvent
export type OnPointerMove = (e: PointerMoveEvent) => ReturnVoid
