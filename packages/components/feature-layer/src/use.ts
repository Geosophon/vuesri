import { _VaLayerUse } from '@vuesri-core/components/layer'
import { watchEffect } from 'vue'
import type SpatialReference from '@arcgis/core/geometry/SpatialReference'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type View from '@arcgis/core/views/View'
import type Renderer from '@arcgis/core/renderers/Renderer'

export function useSetLayerOptions (layer:
  FeatureLayer |
  WFSLayer
, props: {
  renderer: Renderer | undefined
  visible: boolean
  definitionExpression: string
  popupEnabled: boolean
  maxScale: number
  minScale: number
  title: string
  cursor: string
  opacity?: number
}) {
  
  _VaLayerUse.useSetLayerOptions(layer, props)
  watchEffect(() => {
    if (props.renderer === undefined) return
    layer.renderer = props.renderer
  })
  watchEffect(() => {
    layer.definitionExpression = props.definitionExpression
  })
  watchEffect(() => {
    layer.popupEnabled = props.popupEnabled
  })

}

export function useSetLayerSpatialReference (
  view: View, 
  layer:FeatureLayer | WFSLayer, 
  props: {
  spatialReference?: SpatialReferenceProperties 
}) {
  
  watchEffect(() => {
    view.when(() => {
      layer.spatialReference = (props.spatialReference || view.spatialReference) as SpatialReference
    })
  })

}
