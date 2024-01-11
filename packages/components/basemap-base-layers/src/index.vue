<script lang="ts">
import { defineComponent } from 'vue'
import { useBasemap, useLayer } from '@vuesri-core/shared/use'
import { _VaLayerUse } from '@vuesri-core/components/layer'
export default defineComponent({
  name: 'VaBasemapBaseLayers',
  setup () {
    const basemap = useBasemap()
    const layer = useLayer()
    _VaLayerUse.useAddLayer(basemap.baseLayers, layer, {})
    return () => null
  },
})
</script>
