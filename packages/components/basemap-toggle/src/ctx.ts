import { UiAddPosition } from '@vuesri-core/shared/types'
import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  defaultOptions: {
    type: Object as PropType<__esri.BasemapToggleProperties>,
    default: () => ({}),
  },
  position: {
    type: [String, Object] as PropType<UiAddPosition>,
    default: 'bottom-right' as UiAddPosition,
  },
  visible: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}