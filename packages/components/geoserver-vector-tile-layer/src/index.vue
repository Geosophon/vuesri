<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { VectorTileLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView } from '@vuesri-core/composables'
import type { Style } from 'mapbox-gl'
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
    // const baseLayer = map.basemap.baseLayers.getItemAt(0) as __esri.TileLayer
    // console.log('baseLayer: ',baseLayer)

    const vectorTileJson = createVectorTileJson(
      props, 
      // baseLayer.tileInfo,
      props.tileInfo,
    )

    console.log('vectorTileJson: ',vectorTileJson)

    const { interceptorToggle } = useRequestInterceptor({
      urls: [ props.url ],
      before: (e) => {
        // /geoserver/gwc/service/wmts?REQUEST=GetTile&SERVICE=WMTS&VERSION=1.0.0&FORMAT=application%2Fvnd.mapbox-vector-tile&TILEROW=0&TILECOL=2&LAYER=cite%3AV20240121-000001-P3&TILEMATRIXSET=EPSG%3A4326&TILEMATRIX=2
        const params = qs.parse(e.url)
        const requestOptions  = e.requestOptions as __esri.RequestOptions
        if (!requestOptions.query) {
          requestOptions.query = {}
        }
        const query = requestOptions.query as QueryParams
        if (params?.FORMAT === 'application/vnd.mapbox-vector-tile') {
          query.TILEMATRIX = `${params.TILEMATRIXSET}:${params.TILEMATRIX}`
        }
      },
    })
    interceptorToggle.add()

    const blobUrl = URL.createObjectURL(
      new Blob([JSON.stringify(vectorTileJson)]),
    )
  
    const layer = new VectorTileLayer({
      style: {
        version: 8,
        sources: {
          esri: {
            type: 'vector',
            url: blobUrl,
          },
        },
        layers: [
          {
            id: 'polygon',
            type: 'fill',
            source: 'esri',
            'source-layer': props.layerId.split(':')[1],
            paint: {
              'fill-color': 'red',
            },
            
          },
        ],
      } satisfies Style,

     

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
