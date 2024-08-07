<script lang="ts">
import { defineComponent } from 'vue'
import { useBasemap, useLayer } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
export default defineComponent({
  name: 'VaBasemapBaseLayers',
  props: {
    keepAlive: {
      type: Boolean,
      default: false,
    },
    index: {
      type: Number,
      default: undefined,
    },
  },
  setup (props) {
    const basemap = useBasemap()
    const layer = useLayer()
    _VaLayerUse.useAddLayer(basemap.baseLayers, layer, props)
    return () => null
  },
})
</script>
