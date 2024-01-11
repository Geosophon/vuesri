export interface LoadEvent {
  layer: __esri.ImageryLayer
  view: __esri.View
}
export type OnLoad = (event: LoadEvent) => void

export {}
