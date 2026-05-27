import { ReturnVoid } from '@vunk/core'
import type ImageryTileLayer from '@arcgis/core/layers/ImageryTileLayer'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  layer: ImageryTileLayer,
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
