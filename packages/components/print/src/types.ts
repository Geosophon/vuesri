import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view: __esri.View,
  print: __esri.Print
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
