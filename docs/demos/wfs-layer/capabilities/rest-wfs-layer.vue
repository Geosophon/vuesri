<script lang="ts" setup>
import { VaWfsLayer } from '@vuesri-core/components/wfs-layer'
import { wfsUtils } from '@vuesri-core/arcgis'
import { PropType, Ref, shallowRef, watchEffect } from 'vue'
const props = defineProps({
  capabilities: {
    type: Object as PropType<__esri.WFSCapabilities>,
  },
  name: {
    type: String,
  },
  namespaceUri: {
    type: String,
  },
  options: {
    type: Object as PropType<__esri.wfsUtilsGetWFSLayerInfoOptions>,
    default: () => ({}),
  },
})

const wfsLayerInfo = shallowRef(null) as Ref<__esri.WFSLayerInfo|null>

watchEffect(r)
function r () {
  wfsLayerInfo.value = null
  if (!props.capabilities) {
    return
  }
  wfsUtils.getWFSLayerInfo(
    props.capabilities,
    props.name,
    props.namespaceUri,
    props.options,
  ).then(res => {
    wfsLayerInfo.value = res
  })
}
</script>
<template>
  <VaWfsLayer
    v-if="wfsLayerInfo"
    :wfsLayerInfo="wfsLayerInfo"
  ></VaWfsLayer>
</template>
