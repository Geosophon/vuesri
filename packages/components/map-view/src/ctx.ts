import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _ViewEventsCtx } from '@vuesri-core/components/view'
export const props = {
  ..._ViewEventsCtx.props,
  defaultOptions: {
    type: Object as PropType< __esri.MapViewProperties>,
    default: () => ({}),
  },
  cursor: {
    type: String,
    default: '',
  },
}

export const emits = {
  ..._ViewEventsCtx.emits,
  load: (e: LoadEvent) => e,
}