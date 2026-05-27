import { ReturnVoid } from '@vunk/core'
import type WebTileLayer from '@arcgis/core/layers/WebTileLayer'
import type { WebTileLayerProperties } from '@arcgis/core/layers/WebTileLayer'
import type View from '@arcgis/core/views/View'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'

export type DefaultOptions = WebTileLayerProperties & { spatialReference?: SpatialReferenceProperties }
export type LoadEvent = {
  view: View,
  layer: WebTileLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
