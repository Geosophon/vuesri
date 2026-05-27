import { ReturnVoid } from '@vunk/core'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
