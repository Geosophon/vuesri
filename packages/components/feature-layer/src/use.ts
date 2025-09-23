import { _VaLayerUse } from '@vuesri-core/components/layer'
import { watchEffect } from 'vue'

export function useSetLayerOptions (layer:
  __esri.FeatureLayer |
  __esri.WFSLayer
, props: {
  renderer: __esri.Renderer | undefined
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
  view: __esri.View, 
  layer:__esri.FeatureLayer | __esri.WFSLayer, 
  props: {
  spatialReference?: __esri.SpatialReferenceProperties 
}) {
  
  watchEffect(() => {
    view.when(() => {
      layer.spatialReference = (props.spatialReference || view.spatialReference) as __esri.SpatialReference
    })
  })

}
