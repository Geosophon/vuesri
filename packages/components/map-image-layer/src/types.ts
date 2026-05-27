import { ReturnVoid } from '@vunk/core'
import type MapImageLayer from '@arcgis/core/layers/MapImageLayer'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View
  layer: MapImageLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
