import { Cluster3DLayer } from '@vuesri-core/components/cluster-3d-layer'

export interface Cluster3DLayerProperties extends __esri.FeatureLayerProperties {



}

export interface LoadEvent {
  layer: Cluster3DLayer
  view: __esri.SceneView
}
export {}
