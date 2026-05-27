import type SceneView from '@arcgis/core/views/SceneView'
import type DirectLineMeasurement3D from '@arcgis/core/widgets/DirectLineMeasurement3D'

export interface LoadEvent {
  ui: DirectLineMeasurement3D,
  view:  SceneView
}

