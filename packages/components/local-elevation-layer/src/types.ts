import { ReturnVoid } from '@vunk/core'
import type { LocalElevationLayer, LocalElevationRenderer } from './core'
import type Graphic from '@arcgis/core/Graphic'
import type SceneView from '@arcgis/core/views/SceneView'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type { BaseElevationLayerProperties } from '@arcgis/core/layers/BaseElevationLayer'

export interface LocalElevationProperties extends BaseElevationLayerProperties {
  source?: Graphic[]
  geometry?: Polygon
  renderer?: LocalElevationRenderer
}

export interface LoadEvent {
  layer: LocalElevationLayer
  view: SceneView
}

export type OnLoad = (event: LoadEvent) => ReturnVoid


export interface LocalElevationRendererProperties {
  defaultElevation?: number
}

export interface LocalElevationGeometryRendererProperties extends LocalElevationRendererProperties {
  expression?: (graphic: Graphic) => number
}

export {
  LocalElevationLayer,
}
