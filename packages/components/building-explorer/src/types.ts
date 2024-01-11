import { ReturnVoid } from '@vunk/core'

export interface LoadEvent {
  view:  __esri.SceneView
  buildingExplorer: __esri.BuildingExplorer
}
export type OnLoad = (event: LoadEvent) => ReturnVoid
export {}
