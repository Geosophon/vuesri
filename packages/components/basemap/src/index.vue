<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, onUnmounted, provide, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { Basemap } from '@vuesri-core/arcgis'
export default defineComponent({
  name: 'VaBasemap',
  props,
  emits,
  setup (props, { emit, slots }) {
    const view = useView()
    const map = view.map
    const originBasemap = map.basemap

    const basemap = new Basemap({
      ...props.defaultOptions,
    })

    watchEffect(() => {
      basemap.baseLayers = props.baseLayers as __esri.Collection<__esri.Layer>
    })
    watchEffect(() => {
      basemap.spatialReference = (props.spatialReference || view.spatialReference) as __esri.SpatialReference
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
