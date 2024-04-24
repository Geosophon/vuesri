import { ReturnVoid } from '@vunk/core'

export interface LoadEvent  {
  layer: __esri.MediaLayer
  view: __esri.View
  
}

export type OnLoad = (event: LoadEvent) => ReturnVoid

export {}
