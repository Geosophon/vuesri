<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, provide, shallowRef, watch, watchEffect } from 'vue'
import { WMTSLayer } from '@vuesri-core/arcgis'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { useView, useRequestInterceptor } from '@vuesri-core/composables'
import { overwriteAction, createWGS84BoundingBoxDOM } from './utils'
import { ReplaceTileMatrixTag } from './types'

export default defineComponent({
  name: 'VaWmtsLayer',
  props,
  emits,
  setup (props, { emit }) {
    const view = useView()
    const map = view.map


    /* 重写  Request */
    const overwriteTileMatrixInfo = computed(() => {
   
      return props.overwriteCapabilities?.replaceTileMatrixSets.reduce((prev, cur) => {
        prev[cur.find] = overwriteAction[cur.replacement](cur.find)
        return prev
      }, {} as Record<string, ReplaceTileMatrixTag>) ?? {}
    })
    const { interceptorToggle } = useRequestInterceptor({
      urls: [ 
        new RegExp(`${props.url}.*VUESRI=VaWmtsLayer`),
      ],
      before (request) {
        const subDomains = props.subDomains
        if (subDomains)  {
          // 替换 subDomain
          request.url = request.url.replace(
            '{subDomain}', 
            subDomains[Math.floor(Math.random() * subDomains.length)])
        }
      },
      after (e) {
        if (e.url?.includes('request=GetCapabilities')) {
          const xmlString: string = e.data
          const parser = new DOMParser()
          const xmlDoc = parser.parseFromString(xmlString, 'application/xml')
          const Contents = xmlDoc.getElementsByTagName('Contents')[0]
          const Layers = xmlDoc.getElementsByTagName('Layer')

          // 遍历所有的Layer
          for (let i = 0; i < Layers.length; i++) {
            const Layer = Layers[i]
            const TileMatrixSetLinks = Layer.getElementsByTagName('TileMatrixSetLink')

            // 遍历 TileMatrixSetLinks
            for (let j = 0; j < TileMatrixSetLinks.length; j++) {
              const TileMatrixSetLink = TileMatrixSetLinks[j]
                
              /* 
                  匹配到对应的 TileMatrixSetLink
                  <TileMatrixSetLink>
                    <TileMatrixSet>w</TileMatrixSet>
                  </TileMatrixSetLink>
                  做替换
                */

              if (
                TileMatrixSetLink.textContent 
                  && overwriteTileMatrixInfo.value[TileMatrixSetLink.textContent]
              ) {
                TileMatrixSetLink.replaceWith(
                  overwriteTileMatrixInfo.value[TileMatrixSetLink.textContent].TileMatrixSetLink,
                )
              }
            
            }

            // 找到当前Layer, 替换其 WGS84BoundingBox
            const Identifier = Layer.getElementsByTagName('ows:Identifier')[0]
            if (Identifier && props.activeLayer?.id && props.overwriteCapabilities?.extend) {
              if (props.activeLayer.id === Identifier.textContent) {
                const WGS84BoundingBox = Layer.getElementsByTagName('ows:WGS84BoundingBox')[0]
                WGS84BoundingBox.replaceWith(
                  createWGS84BoundingBoxDOM(
                    props.overwriteCapabilities.extend,
                  ),  
                )
              }
            }
             
 
          }
          const TileMatrixSets = Contents.getElementsByTagName('TileMatrixSet')

          for (let i = 0; i < TileMatrixSets.length; i++) {
            const TileMatrixSet = TileMatrixSets[i]
            const Identifier = TileMatrixSet.getElementsByTagName('ows:Identifier')[0]

            if (Identifier) {
              /* 
                  匹配到对应的 TileMatrixSet
                 <TileMatrixSet>
                  <ows:Identifier>w</ows:Identifier>
                  做替换
                */
              if (overwriteTileMatrixInfo.value[Identifier.textContent as string]) {
                TileMatrixSet.replaceWith(
                  overwriteTileMatrixInfo.value[Identifier.textContent as string].TileMatrixSet,
                )
      
              }
            }
          }

        

          e.data = xmlDoc.documentElement.outerHTML


          setTimeout(() => {
            console.log('Capabilities For Dev: ', e.data)
          }, 1000)
        }
      },
    })
    interceptorToggle.add()
    /* end of 重写  Request */
 



    const layer = new WMTSLayer({
      ...(props.activeLayer 
        ? { activeLayer: props.activeLayer } 
        : {}
      ),
      ...props.defaultOptions,
    })

  
    const sublayerReflect = shallowRef<
      Record<string, __esri.WMTSSublayer>
    >({})
    layer.when(() => {
      sublayerReflect.value = layer.sublayers.reduce((prev, cur) => {
        prev[cur.id] = cur as __esri.WMTSSublayer
        return prev
      }, {} as Record<string, __esri.WMTSSublayer>)
      console.log('sublayerReflect: ', sublayerReflect.value)
    })

    watchEffect(() => {
      layer.url = props.url as string
    })

    watchEffect(() => {
      layer.serviceMode = props.serviceMode 
    })

    watchEffect(() => {
      layer.customParameters = {
        ...props.customParameters,
        // for RequestInterceptor
        'VUESRI': 'VaWmtsLayer',
      } 
    })

    watchEffect(() => {
      if (!props.sublayers) return  
      layer.sublayers = props.sublayers as unknown as __esri.Collection<__esri.WMTSSublayer>
    })


    watch(() => [
      props.activeLayer?.id,
      props.activeLayer?.imageFormat,
    ], ([id, imageFormat]) => {
      
      if (!id) return
 

      layer.when().then(() => {
        const beActiveLayer = sublayerReflect.value[id]
        
        if (imageFormat) {
          beActiveLayer.imageFormat = imageFormat as string
        }
        layer.activeLayer = beActiveLayer as __esri.WMTSSublayer
        console.log('layer.activeLayer: ', layer.activeLayer)
        layer.refresh()
      })
    }, { immediate: true })

    watchEffect(() => {
      layer.title = props.title as string
    })

    
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    
    provide('vaLayer', layer)
    provide('vaWmtsLayer', layer)

    
    emit('load', { view, layer })

    return {}
  },
})
</script>
<template>
  <slot></slot>
</template>
