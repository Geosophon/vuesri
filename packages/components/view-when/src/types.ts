import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view: __esri.View
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
