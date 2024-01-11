import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view: __esri.View
  basemap: __esri.Basemap
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
