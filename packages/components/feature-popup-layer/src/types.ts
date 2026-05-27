import { ReturnVoid } from '@vunk/core'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type View from '@arcgis/core/views/View'
import type FeatureSet from '@arcgis/core/rest/support/FeatureSet'

export type LoadEvent = {
  featureSet: FeatureSet | undefined,
  view: View,
  layer: FeatureLayer|GeoJSONLayer
}
export type OnLoad = (e:LoadEvent) => ReturnVoid
