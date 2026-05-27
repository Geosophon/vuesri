
import { ReturnVoid } from '@vunk/core'
import type View from '@arcgis/core/views/View'

export interface LoadEvent {
  view: View
}
export type OnLoad = (e: LoadEvent) => ReturnVoid
export {}
