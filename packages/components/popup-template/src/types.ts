import { ReturnVoid } from '@vunk/core'
import type PopupTemplate from '@arcgis/core/PopupTemplate'
import type View from '@arcgis/core/views/View'
import type Graphic from '@arcgis/core/Graphic'

 type ContentOption = {
  el: HTMLDivElement|null
  attributes: Record<string, any>
}
export type GraphicToNode = Map<Graphic, ContentOption>

export type LoadEvent = {
  view: View,
  popupTemplate: PopupTemplate
}
export type OnLoad = (e:LoadEvent) => ReturnVoid


