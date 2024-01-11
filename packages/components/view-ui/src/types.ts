import type { UiAddPosition } from '@vuesri-core/shared/types'
import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  view:__esri.View
  el: HTMLDivElement
}
export type OnLoad = (e:LoadEvent) => ReturnVoid


export {
  UiAddPosition,
}
