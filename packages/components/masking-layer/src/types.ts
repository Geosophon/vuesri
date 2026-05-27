import { ReturnVoid } from '@vunk/core'
import type View from '@arcgis/core/views/View'

export type LoadEvent = {
  view: View,
  layer: VAEsri.MaskingLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
