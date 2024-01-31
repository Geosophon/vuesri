<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, ref, watch } from 'vue'
import { VaWmtsLayer, _VaWmtsLayerCtx } from '@vuesri-core/components/wmts-layer'
const tdtBase = 'https://{subDomain}.tianditu.gov.cn'
const subDomains = ['t0', 't1', 't2', 't3',  't4', 't5', 't6', 't7']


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
      subDomains,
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
    :sub-domains="subDomains"
    :overwrite-capabilities="{
      replaceTileMatrixSets: [
        {
          find: 'w',
          replacement: 'PM',
        },
      ],
    }"
    v-on="onEmits"
  >
    <slot></slot>
  </VaWmtsLayer>
</template>
