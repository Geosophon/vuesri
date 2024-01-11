import { UiAddPosition } from '@vuesri-core/shared/types'
import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  position: {
    type: [String, Object] as PropType<UiAddPosition>,
    default: 'manual' as UiAddPosition,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
