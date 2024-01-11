<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, provide } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
import { WebTileLayer } from '@vuesri-core/arcgis'

export default defineComponent({
  name: 'VaWebTileLayer',
  emits,
  props,
  setup (props, { emit, slots }) {
    const view = useView()
    const map = view.map
    // core
    const layer = new WebTileLayer({
      ...props.defaultOptions,
    })
    _VaLayerUse.useSetLayerOptions(layer, props)
    _VaLayerUse.useAddLayer(map, layer, props)
    provide('vaWebTileLayer', layer)
    provide('vaLayer', layer)
    emit('load', { view, layer })
    return () => slots.default?.()
  },
})
</script>
