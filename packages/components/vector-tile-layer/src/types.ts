import type { Style } from 'mapbox-gl'
import { ReturnVoid } from '@vunk/core'
import type VectorTileLayer from '@arcgis/core/layers/VectorTileLayer'
import type { VectorTileLayerProperties } from '@arcgis/core/layers/VectorTileLayer'
import type View from '@arcgis/core/views/View'

export type DefaultOptions = VectorTileLayerProperties

export type LoadEvent = {
  view: View,
  layer: VectorTileLayer,
}

export type OnLoad = (e:LoadEvent) => ReturnVoid

export {
  Style,
}
