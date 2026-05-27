import { ReturnVoid } from '@vunk/core'
import type ElevationLayer from '@arcgis/core/layers/ElevationLayer'
import type SceneView from '@arcgis/core/views/SceneView'

export interface LoadEvent {
  view: SceneView
  layer: ElevationLayer
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {}
