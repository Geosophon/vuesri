import { ReturnVoid } from '@vunk/core'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'
import type Collection from '@arcgis/core/core/Collection'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  sublayer: Sublayer,
  sublayers: Collection<Sublayer>
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
