import { ReturnVoid } from '@vunk/core'
export type LoadEvent = {
  featureSet: __esri.FeatureSet,
  view: __esri.View,
  layer: __esri.FeatureLayer|__esri.GeoJSONLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
