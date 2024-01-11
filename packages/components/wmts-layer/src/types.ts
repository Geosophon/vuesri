import { ReturnVoid } from '@vunk/core'

export type LoadEvent = {
  view: __esri.View,
  layer: __esri.WMTSLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid

