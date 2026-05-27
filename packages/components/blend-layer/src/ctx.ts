import { PropType } from 'vue'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'
import type { BlendLayer } from '@arcgis/core/layers/mixins/BlendLayer'
import type { Effect } from '@arcgis/core/layers/support/FeatureEffect'

export const props = {
  effect: {
    type: Object as PropType<Effect>,
    default: undefined,
  },
  blendMode: {
    type: String as PropType<BlendLayer['blendMode']>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)