<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VectorTileLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'
import { createVectorTileJson } from './const'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
import { QueryParams } from './types'
import qs from 'qs'


export default defineComponent({
  name: 'VaGeoserverVectorTileLayer',
  props,
  emits,
  setup (props) {
    const view = useView()
    const map = view.map


    const vectorTileJson = createVectorTileJson(
      props, 
      props.tileInfo,
    )
    const { interceptorToggle } = useRequestInterceptor({
      urls: [ 
        new RegExp(`${props.url}.*FORMAT=application%2Fvnd.mapbox-vector-tile`),
      ],
      before: (e) => {
        const params = qs.parse(e.url)
        const requestOptions  = e.requestOptions as __esri.RequestOptions
        if (!requestOptions.query) {
          requestOptions.query = {}
        }
        const query = requestOptions.query as QueryParams
        query.TILEMATRIX = `${params.TILEMATRIXSET}:${params.TILEMATRIX}`
      },
    })
    interceptorToggle.add()

    const blobUrl = URL.createObjectURL(
      new Blob([JSON.stringify(vectorTileJson)], {
        type: 'application/json',
      }),
    )

    const layer = new VectorTileLayer()
    
    if (props.tileInfo) {
      layer.url = blobUrl
    } else {
      layer.style = {
        version: 8,
        sources: {
          'esri': {
            tiles: [
              vectorTileJson.tiles[0],
            ],
            type: 'vector',
          },
        
        },
        layers: [
          {
            id: 'main',
            type: 'fill',
            'source-layer': props.layerId.split(':')[1],
            source: 'esri',
            paint: {
              'fill-color': '#088',
              'fill-outline-color': 'rgba(0, 0, 0, 0)',
            },
            ...props.defaultLayerOptions,
          },
        ],
      }
    }
  

    provide('vaLayer', layer)
  



    _VaLayerUse.useAddLayer(map, layer, props)
    _VaLayerUse.useSetLayerOptions(layer, props)

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
