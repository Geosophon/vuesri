import { PropType } from 'vue'
import { DefaultOptions, LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<DefaultOptions>,
    default: () => ({}),
  },
}
export const createBindProps = bindPropsFactory(props)

export const emits = {
  load: (e: LoadEvent) => e,
}
export const createOnEmits = onEmitsFactory(emits)
