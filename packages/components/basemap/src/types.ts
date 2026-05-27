import { ReturnVoid } from '@vunk/core'
import type Basemap from '@arcgis/core/Basemap'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View
  basemap: Basemap
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
