<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, ref, watch } from 'vue'
import { VaWmtsLayer, _VaWmtsLayerCtx } from '@vuesri-core/components/wmts-layer'
import { esriConfig } from '@vuesri-core/arcgis'
const tdtBase = 'https://{subDomain}.tianditu.gov.cn'
const subDomains = ['t0', 't1', 't2', 't3',  't4', 't5', 't6', 't7']
esriConfig.request.interceptors?.push({
  urls: [
    tdtBase,
  ],
  before (request) {

    // 替换 subDomain
    request.url = request.url.replace('{subDomain}', 
      subDomains[Math.floor(Math.random() * subDomains.length)
      ],
    )
  },
})

export default defineComponent({
  name: 'VaTdtWmtsLayer',
  components: {
    VaWmtsLayer,
  },
  props,
  emits,
  setup (props, { emit }) {
    const bindProps = _VaWmtsLayerCtx.createBindProps(props)
    const onEmits = _VaWmtsLayerCtx.createOnEmits(emit)

    const tdtUrl = computed(() => {
      return `${tdtBase}/${props.type}/wmts`
    })

    /* reload */
    const ready = ref(true)
    watch(() => props.type, async () => {
      ready.value = false
      await nextTick()
      ready.value = true
    })
    /* reload end */
    
    return {
      ready,
      bindProps,
      onEmits,
      tdtUrl,
    }
  },
})
</script>
<template>
  <VaWmtsLayer 
    v-if="ready"
    v-bind="bindProps"
    :url="tdtUrl"
    :service-mode="'KVP'"
    :custom-parameters="{
      tk: token,
    }"
    v-on="onEmits"
  >
    <slot></slot>
  </VaWmtsLayer>
</template>
