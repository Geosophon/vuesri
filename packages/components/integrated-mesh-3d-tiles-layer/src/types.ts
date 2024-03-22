export interface LoadEvent {
  view: __esri.SceneView
  layer: __esri.IntegratedMesh3DTilesLayer
}

export type OnLoad = (event: LoadEvent) => void
export {}
