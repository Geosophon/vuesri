import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { QueryProperties } from '@arcgis/core/rest/support/Query'

export const props = {
  query: {
    type: Object as PropType<QueryProperties | undefined>,
    default: {},
  },
  visible: {
    type: Boolean,
    default: undefined,
  },

  maxScale: {
    type: Number,
    default: 0,
  },
  minScale: {
    type: Number,
    default: 0,
  },
  queryExtent: {
    type: Boolean,
    default: false,
  },

}

export const emits = {
  'update:visible': (e: boolean) => typeof e === 'boolean',
  load: (e: LoadEvent) => e,
  change: (e: LoadEvent) => e,
}