import { PropType } from 'vue'
import { ClickEvent } from './types'
export const props = {
  query: {
    type: Object as PropType<__esri.QueryProperties>,
    default: () => ({}),
  },
}

export const emits = {
  click: (e: ClickEvent) => e,
}
