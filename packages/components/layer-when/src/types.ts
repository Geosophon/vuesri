import { ReturnVoid } from '@vunk/core'
import type Layer from '@arcgis/core/layers/Layer'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  layer: Layer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
