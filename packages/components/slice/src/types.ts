import { ReturnVoid } from '@vunk/core'
import type Slice from '@arcgis/core/widgets/Slice'
import type SceneView from '@arcgis/core/views/SceneView'

export interface LoadEvent {
  view:  SceneView
  slice:  Slice
}
export type OnLoad = (event: LoadEvent) => ReturnVoid
export {}
