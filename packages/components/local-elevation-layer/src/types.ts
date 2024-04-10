import { ReturnVoid } from '@vunk/core'
import type { LocalElevationLayer, LocalElevationRenderer } from './core'

export interface LocalElevationProperties extends __esri.BaseElevationLayerProperties {
  source?: __esri.Graphic[]
  geometry?: __esri.Polygon
  renderer?: LocalElevationRenderer
}

export interface LoadEvent {
  layer: LocalElevationLayer
  view: __esri.SceneView
}

export type OnLoad = (event: LoadEvent) => ReturnVoid


export interface LocalElevationRendererProperties {
  defaultElevation?: number
}

export interface LocalElevationGeometryRendererProperties extends LocalElevationRendererProperties {
  expression?: (graphic: __esri.Graphic) => number
}

export {
  LocalElevationLayer,
}
