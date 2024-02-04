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
import { VectorSource } from 'mapbox-gl'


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

    const esriSource = {
      type: 'vector',
    } as VectorSource
    if (props.tileInfo) {
      const blobUrl = URL.createObjectURL(
        new Blob([JSON.stringify(vectorTileJson)], {
          type: 'application/json',
        }),
      )
      esriSource.url = blobUrl
    } else {
      esriSource.tiles = [
        vectorTileJson.tiles[0],
      ]
    }

    const layerStyle = {
      version: 8,
      sources: {
        esri: esriSource,
      },
      layers: [
        {
          id: 'main',
          type: 'fill',
          'source-layer': props.layerId.split(':')[1],
          source: 'esri',
          paint: {
            'fill-color': '#088',
            'fill-outline-color': 'green',
          },
          ...props.defaultLayerOptions,
        },
      ],
    }

    console.log('layerStyle: ',layerStyle)



    const layer = new VectorTileLayer({
      style: layerStyle,
    })



  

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
