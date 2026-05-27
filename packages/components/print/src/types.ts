import { ReturnVoid } from '@vunk/core'
import type Print from '@arcgis/core/widgets/Print'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  print: Print
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
