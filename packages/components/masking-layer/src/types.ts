import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view: __esri.View,
  layer: __esri.MaskingLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
