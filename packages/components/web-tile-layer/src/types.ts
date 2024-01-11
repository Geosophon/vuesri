import { ReturnVoid } from '@vunk/core'
export type DefaultOptions = __esri.WebTileLayerProperties & { spatialReference?: __esri.SpatialReferenceProperties }
export type LoadEvent = {
  view: __esri.View,
  layer: __esri.WebTileLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
