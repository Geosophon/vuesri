<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, ref, shallowReactive, watch } from 'vue'
import { Extent, TileInfo, esriRequest } from '@vuesri-core/arcgis'
import { createVectorTileJson } from './const'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
import { QueryParams } from './types'
import qs from 'qs'
import { VectorSource } from 'mapbox-gl'
import WMTSCapabilities from 'ol/format/WMTSCapabilities'
import { optionsFromCapabilities } from 'ol/source/WMTS'
import { VaVectorTileLayer } from '@vuesri-core/components/vector-tile-layer'
import type { RequestOptions } from '@arcgis/core/request/types'
import type geometryExtent from '@arcgis/core/geometry/Extent'
import type supportTileInfo from '@arcgis/core/layers/support/TileInfo'

const parser = new WMTSCapabilities()

export default defineComponent({
  name: 'VaGeoserverVectorTileLayer',
  components: {
    VaVectorTileLayer,
  },
  props,
  emits,

  setup (props) {

    const originOptions = shallowReactive({} as {
      tileInfo: supportTileInfo
      extent: geometryExtent
    })

    const ready = ref(true)
    if (props.optionsFromCapabilities) {
      ready.value = false
      rCapabilities().then(async () => {
        await nextTick()
        ready.value = true
      })
      watch(
        () => [props.url, props.layerId, props.tileMatrixSetId],
        rCapabilities,
      )
    }

  
    const { interceptorToggle } = useRequestInterceptor({
      urls: [ 
        new RegExp(`${props.url}.*FORMAT=application%2Fvnd.mapbox-vector-tile`),
      ],
      before: (e) => {
        const params = qs.parse(e.url)
        const requestOptions  = e.requestOptions as RequestOptions
        if (!requestOptions.query) {
          requestOptions.query = {}
        }
        const query = requestOptions.query as QueryParams

        query.TILEMATRIX = `${params.TILEMATRIXSET}:${params.TILEMATRIX}`

        // props.customParameters
        for (const key in props.customParameters) {
          query[key] = props.customParameters[key]
        }
      },
    })
    interceptorToggle.add()




    const blobUrl = computed(() => {
      const tileInfo = props.tileInfo || originOptions.tileInfo
      if (!tileInfo) return ''
      const fullExtent = props.fullExtent || originOptions.extent
      const vectorTileJson = createVectorTileJson(
        props, 
        tileInfo,
        fullExtent,
      )
      return URL.createObjectURL(
        new Blob([JSON.stringify(vectorTileJson)], {
          type: 'application/json',
        }),
      )
    })


    const esriSource = computed(() => {
      const source = {
        type: 'vector',
      } as VectorSource
      if (blobUrl.value) {
        source.url = blobUrl.value
      } else {
        source.tiles = createVectorTileJson(props).tiles
      }
      return source
    })

    const layerStyle = computed(() => {
      return {
        version: 8,
        sources: {
          esri: esriSource.value,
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

    }) 


    watch(() => layerStyle.value,  async () => {
      ready.value = false
      await nextTick()
      ready.value = true
    })



    async function rCapabilities () {
 
      return esriRequest(props.url, {
        responseType: 'text',
        query: {
          SERVICE: 'WMTS',
          REQUEST: 'GetCapabilities',
          ...props.customParameters,
        },
      }).then((res) => {
        const result = parser.read(res.data)
        const options = optionsFromCapabilities(result, {
          layer: props.layerId,
          matrixSet: props.tileMatrixSetId,
        })
        return [options, result] as const
      }).then(([options, result]) => {
        // eslint-disable-next-line no-console
        if (!options) return console.warn(`No capabilities found for layer ${props.layerId} in ${props.url}`)

        const extentOptions = options.tileGrid.getExtent()
        const tileMatrixSet = result.Contents.TileMatrixSet.find((item) => item.Identifier === props.tileMatrixSetId)

        // eslint-disable-next-line no-console
        if (!tileMatrixSet) return console.warn(`No tileMatrixSet found for layer ${props.layerId} in ${props.url}`)


        const wkid = tileMatrixSet.SupportedCRS.split(':').pop()

        const tileMatrix = tileMatrixSet.TileMatrix
  
        const tileInfo = new TileInfo({
          lods: tileMatrix.map((item, i) => {
            return {
              level: i,
              resolution: options.tileGrid.getResolution(i),
              scale: item.ScaleDenominator,
              rows: item.MatrixHeight,
              cols: item.MatrixWidth,
              origin: options.tileGrid.getOrigin(i),
            }
          }),
          size: [
            options.tileGrid.getTileSize(0) as number,
            options.tileGrid.getTileSize(1) as number,
          ],
          spatialReference: {
            wkid: wkid,
          },
        })

      
        originOptions.extent = new Extent({
          xmin: extentOptions[0],
          ymin: extentOptions[1],
          xmax: extentOptions[2],
          ymax: extentOptions[3],
          spatialReference: {
            wkid: wkid,
          },
        })

        originOptions.tileInfo = tileInfo
     

      })
    }

    return {
      layerStyle,
      ready,
    }
  },
})
</script>
<template>
  <VaVectorTileLayer 
    v-if="ready"
    :style="layerStyle"
    :custom-parameters="customParameters"
  >
    <slot />
  </VaVectorTileLayer>
</template>
