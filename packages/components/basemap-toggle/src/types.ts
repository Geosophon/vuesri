import { UiAddPosition } from '@vuesri-core/shared/types'
import { ReturnVoid } from '@vunk/core'
import type BasemapToggle from '@arcgis/core/widgets/BasemapToggle'
import type View from '@arcgis/core/views/View'

export type {
  UiAddPosition,
}
export type LoadEvent = {
  view: View,
  basemapToggle:BasemapToggle
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
