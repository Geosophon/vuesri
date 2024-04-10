import { ReturnVoid } from '@vunk/core'


export interface LoadEvent {
  view: __esri.SceneView
  layer: __esri.ElevationLayer
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {}
