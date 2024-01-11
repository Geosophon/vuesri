import { ReturnVoid } from '@vunk/core'
export * from '@vuesri-core/components/graphic-hit-events/src/types'
export type LoadEvent = {
  view: __esri.View,
  graphic: __esri.Graphic
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
