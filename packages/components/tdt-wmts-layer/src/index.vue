<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, ref, watch } from 'vue'
import { VaWmtsLayer, _VaWmtsLayerCtx } from '@vuesri-core/components/wmts-layer'
import { useRequestInterceptor } from '@vuesri-core/composables/config'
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
    const { interceptorToggle } = useRequestInterceptor({
      urls: [
        tdtBase,
      ],
      before (request) {

        // 替换 subDomain
        request.url = request.url.replace(
          '{subDomain}', 
          subDomains[Math.floor(Math.random() * subDomains.length)],
        )
      },
    })
    interceptorToggle.add()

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
