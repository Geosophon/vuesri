import { ReturnVoid } from '@vunk/core'
import type MapView from '@arcgis/core/views/MapView'

export type LoadEvent = {
  view: MapView
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
