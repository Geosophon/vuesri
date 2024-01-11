import { PropType } from 'vue'
import { LoadEvent } from './types'
export const props = {
  layer: {
    type: Object as PropType<__esri.Layer>,
    default: undefined,
  },
}
export const emits = {
  load: (e: LoadEvent) => e,
}