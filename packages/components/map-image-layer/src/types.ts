import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view: __esri.View
  layer: __esri.MapImageLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
