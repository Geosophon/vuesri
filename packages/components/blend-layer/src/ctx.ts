import { PropType } from 'vue'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  effect: {
    type: Object as PropType<__esri.Effect>,
    default: undefined,
  },
  blendMode: {
    type: String as PropType<__esri.BlendLayer['blendMode']>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)