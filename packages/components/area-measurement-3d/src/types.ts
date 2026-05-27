import type SceneView from '@arcgis/core/views/SceneView'
import type AreaMeasurement3D from '@arcgis/core/widgets/AreaMeasurement3D'

export interface LoadEvent {
  ui: AreaMeasurement3D,
  view:  SceneView
}
export {}
