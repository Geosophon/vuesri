import { UiAddPosition } from '@vuesri-core/shared/types'
import { ReturnVoid } from '@vunk/core'

export type {
  UiAddPosition,
}
export type LoadEvent = {
  view: __esri.View,
  basemapToggle:__esri.BasemapToggle
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
