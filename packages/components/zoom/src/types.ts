import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'
import type Zoom from '@arcgis/core/widgets/Zoom'

export interface LoadEvent {
  ui: Zoom,
  view: MapView | SceneView
}
export {}
