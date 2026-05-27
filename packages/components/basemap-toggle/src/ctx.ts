import { UiAddPosition } from '@vuesri-core/shared/types'
import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { BasemapToggleProperties } from '@arcgis/core/widgets/BasemapToggle'

export const props = {
  defaultOptions: {
    type: Object as PropType<BasemapToggleProperties>,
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