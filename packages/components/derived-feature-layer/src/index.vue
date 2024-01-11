<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, Ref, shallowRef, watch } from 'vue'
import { VaClientFeatureLayer } from '@vuesri-core/components/client-feature-layer'
import { VaLayerWhen } from '@vuesri-core/components/layer-when'
import { useFeatureLayer } from '@vuesri-core/shared/use'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
import { _VaClientFeatureLayerCtx } from '@vuesri-core/components/client-feature-layer'
export default defineComponent({
  name: 'VaDerivedFeatureLayer',
  components: {
    VaClientFeatureLayer,
    VaLayerWhen,
  },
  emits,
  props,
  setup (props, { emit }) {
    const layer = useFeatureLayer() 
    const featureLayerProps = _VaFeatureLayerCtx.createBindProps(props, ['renderer'])
    const clientFeatureLayerOnEmit = _VaClientFeatureLayerCtx.createOnEmits(emit)
    
    const source = shallowRef([]) as Ref<__esri.Graphic[]>
    watch(() => {
      return props.query && {...props.query}
    }, v => {
      if (v) {
        layer.queryFeatures({
          where: '1=1',
          returnGeometry: true,
          outFields: ['*'],
          outSpatialReference: layer.spatialReference,
          ...v,
        }).then(res => {
          source.value = res.features
        })
      } else {
        source.value = []
      }
    }, { immediate: true })

    // core
    return {
      source,
      featureLayerProps,
      clientFeatureLayerOnEmit,
    }
  },
})
</script>
<template>
  <VaLayerWhen>
    <template #default="{layer:featureLayer}">
      <VaClientFeatureLayer
        :object-id-field="featureLayer.objectIdField"
        :geometry-type="featureLayer.geometryType"
        :fields="featureLayer.fields"
        :source="source"
        :renderer="renderer||featureLayer.renderer"
        v-bind="featureLayerProps"
        v-on="clientFeatureLayerOnEmit"
      >
        <slot></slot>
      </VaClientFeatureLayer>
    </template>
  </VaLayerWhen>
</template>
