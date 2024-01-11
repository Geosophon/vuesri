<script lang="ts">
import { useFeatureLayer, useSceneView } from '@vuesri-core/composables'
import { NormalObject } from '@vunk/core'
import { defineComponent, PropType, watch } from 'vue'
import { isNotEmptyObject } from '@vunk/core/shared/utils-object'
export default defineComponent({
  props: {
    data: {
      type: Object as PropType<NormalObject>,
      // required: true,
      default: () => ({}),
    },
  },
  setup (props) {
    const layer = useFeatureLayer()
    const view = useSceneView()
    watch(() => props.data, () => {
      if (isNotEmptyObject(props.data)) {
        /* object to where */
        const where = Object.entries(props.data).map(([key, value]) => {
          if (typeof value === 'string') {
            return `${key}='${value}'`
          } 
          if (typeof value === 'number') {
            return `${key}=${value}`
          }
        }).join(' AND ')

        layer.queryFeatures({
          where,
          outFields: ['*'],
          returnGeometry: true,
        }).then((res) => {
          /* 打开对应弹窗 */
          const { features } = res
          if (features.length) {
            view.goTo(features)
            view.popup.open({
              features,
            })
          
          }
        })
      }

    }, { immediate: true })

    return {}
  },
})
</script>
<template>
  <div></div>
</template>
