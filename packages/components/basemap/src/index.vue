<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onUnmounted, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { Basemap, Map } from '@vuesri-core/arcgis'
import type SpatialReference from '@arcgis/core/geometry/SpatialReference'
import type Layer from '@arcgis/core/layers/Layer'
import type Collection from '@arcgis/core/core/Collection'

export default defineComponent({
  name: 'VaBasemap',
  props,
  emits,
  setup (props, { emit, slots }) {
    const view = useView()
    const map = view.map as Map
    const originBasemap = map.basemap

    const basemap = new Basemap({
      ...props.defaultOptions,
    })

    watchEffect(() => {
      basemap.baseLayers = props.baseLayers as Collection<Layer>
    })
    watchEffect(() => {
      basemap.spatialReference = (props.spatialReference || view.spatialReference) as SpatialReference
    })
    watchEffect(() => {
      basemap.thumbnailUrl = props.thumbnailUrl
    })
    !props.orphan && (map.basemap = basemap)
    onUnmounted(() => { //还原basemap
      if (props.keepAlive) {
        return
      }
      map.basemap === basemap && (map.basemap = originBasemap)
    })

    provide('vaBasemap', basemap)
    emit('load', { view, basemap })
    return () => slots.default?.()
  },
})
</script>
