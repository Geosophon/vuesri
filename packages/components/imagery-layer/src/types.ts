import type View from '@arcgis/core/views/View'
import type ImageryLayer from '@arcgis/core/layers/ImageryLayer'

export interface LoadEvent {
  layer: ImageryLayer
  view: View
}
export type OnLoad = (event: LoadEvent) => void

export {}
