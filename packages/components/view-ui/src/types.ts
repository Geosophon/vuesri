import type { UiAddPosition } from '@vuesri-core/shared/types'
import { ReturnVoid } from '@vunk/core'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view:View
  el: HTMLDivElement
}
export type OnLoad = (e:LoadEvent) => ReturnVoid


export {
  UiAddPosition,
}
