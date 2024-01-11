export interface LoadEvent {
  layer: __esri.BuildingSceneLayer
  view: __esri.SceneView
}
export type OnLoad = (event: LoadEvent) => void

export {}
