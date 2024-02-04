import type { Style } from 'mapbox-gl'
import { ReturnVoid } from '@vunk/core'

export type DefaultOptions = __esri.VectorTileLayerProperties

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.VectorTileLayer,
}

export type OnLoad = (e:LoadEvent) => ReturnVoid

export {
  Style,
}
