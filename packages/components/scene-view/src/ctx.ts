import { PropType } from 'vue'
import { LoadEvent } from './types'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'
import type { SceneViewProperties } from '@arcgis/core/views/SceneView'

export const props = {
  defaultOptions: {
    type: Object as PropType<SceneViewProperties>,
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