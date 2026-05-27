import { PropType } from 'vue'
import { ClickEvent } from './types'
import type { QueryProperties } from '@arcgis/core/rest/support/Query'

export const props = {
  query: {
    type: Object as PropType<QueryProperties>,
    default: () => ({}),
  },
}

export const emits = {
  click: (e: ClickEvent) => e,
}
