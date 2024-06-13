import { PropType } from 'vue'
import { LoadEvent } from './types'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  defaultOptions: {
    type: Object as PropType<__esri.SceneViewProperties>,
    default: () => ({}),
  },
  cursor: {
    type: String,
    default: '',
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  load: (e: LoadEvent) => e,
}