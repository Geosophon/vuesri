import { ReturnVoid } from '@vunk/core'
import type Graphic from '@arcgis/core/Graphic'
import type View from '@arcgis/core/views/View'

export * from '@vuesri-core/components/graphic-hit-events/src/types'
export type LoadEvent = {
  view: View,
  graphic: Graphic
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
