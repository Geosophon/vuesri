<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { NormalObject } from '@vunk/core'

export default defineComponent({
  prop: {
    source: {
      type: Object as PropType<NormalObject>,
      required: true,
    },
  },
  setup () {
    return {}
  },
})
</script>
<template>
<VkRenderer :source="source" :type-field="'layerType'">

  <VkRendererTemplate type="wms">
    <template #default="{ raw }">
      <VaWmsLayer
        :url="raw.url"
        :sublayers="[
          {
            name: raw.layerName,
          }
        ]"
      ></VaWmsLayer>
    </template>
  </VkRendererTemplate>

  <VkRendererTemplate
    type="feature"
  >
    <template #default="{ raw }">
      <VaServerFeatureLayer
        :url="raw.url"
      >

      </VaServerFeatureLayer>
    </template>
  </VkRendererTemplate>

</VkRenderer>
</template>
