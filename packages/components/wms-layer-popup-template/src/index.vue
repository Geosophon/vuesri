<script lang="ts">
import { usePopupTemplate, useWmsLayer } from '@vuesri-core/composables'
import { props, emits } from './ctx'
import { defineComponent,  onBeforeUnmount } from 'vue'
import { request, Graphic } from '@vuesri-core/arcgis'


export default defineComponent({
  name: 'VaWmsLayerPopupTemplate',
  emits,
  props,
  setup (props, { emit }) {
    const layer = useWmsLayer()
    const origin = layer.fetchFeatureInfoFunction
    const popupTemplate = usePopupTemplate()
    
    layer.fetchFeatureInfoFunction = async (query) => {
      // Explicitly request a GeoJSON response.
      query.info_format = 'application/json'

      // Request the first five features (if any).
      query.feature_count = 5

      // Perform the web request.
      const { data } = await request(layer.featureInfoUrl, { 
        query,

      })  
      // Convert each GeoJSON feature into an Esri graphic.
      return data.features.map(
        (feature) => new Graphic({
          attributes: feature.properties,

          // Define a popup template to format field names and values in a table.
          popupTemplate: popupTemplate,

        }),
      )

    }
    onBeforeUnmount(() => {
      layer.fetchFeatureInfoFunction = origin
    })
    return {
      popupTemplate,
    }
  },
})
</script>
<template>
  <slot></slot>
</template>
