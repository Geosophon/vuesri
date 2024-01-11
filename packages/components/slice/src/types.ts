import { ReturnVoid } from '@vunk/core'

export interface LoadEvent {
  view:  __esri.SceneView
  slice:  __esri.Slice
}
export type OnLoad = (event: LoadEvent) => ReturnVoid
export {}
