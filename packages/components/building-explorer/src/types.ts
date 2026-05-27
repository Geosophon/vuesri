import { ReturnVoid } from '@vunk/core'
import type BuildingExplorer from '@arcgis/core/widgets/BuildingExplorer'
import type SceneView from '@arcgis/core/views/SceneView'

export interface LoadEvent {
  view:  SceneView
  buildingExplorer: BuildingExplorer
}
export type OnLoad = (event: LoadEvent) => ReturnVoid
export {}
