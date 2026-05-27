import type SceneView from '@arcgis/core/views/SceneView'
import type BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer'

export interface LoadEvent {
  layer: BuildingSceneLayer
  view: SceneView
}
export type OnLoad = (event: LoadEvent) => void

export {}
