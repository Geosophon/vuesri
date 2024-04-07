import { ReturnVoid } from '@vunk/core'
import type { LocalElevationLayer } from './core'

export interface LocalElevationProperties extends __esri.BaseElevationLayerProperties {
  geometry?: __esri.Polygon
  elevation?: number
}

export interface LoadEvent {
  layer: LocalElevationLayer
  view: __esri.SceneView
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {
  LocalElevationLayer,
}
