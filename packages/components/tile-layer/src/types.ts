import { ReturnVoid } from '@vunk/core'
import type TileLayer from '@arcgis/core/layers/TileLayer'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  layer: TileLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
