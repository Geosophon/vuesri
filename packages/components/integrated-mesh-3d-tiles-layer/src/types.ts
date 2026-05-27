import type IntegratedMesh3DTilesLayer from '@arcgis/core/layers/IntegratedMesh3DTilesLayer'
import type SceneView from '@arcgis/core/views/SceneView'

export interface LoadEvent {
  view: SceneView
  layer: IntegratedMesh3DTilesLayer
}

export type OnLoad = (event: LoadEvent) => void
export {}
