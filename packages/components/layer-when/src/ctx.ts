import { PropType } from 'vue'
import { LoadEvent } from './types'
import type Layer from '@arcgis/core/layers/Layer'

export const props = {
  layer: {
    type: Object as PropType<Layer>,
    default: undefined,
  },
}
export const emits = {
  load: (e: LoadEvent) => e,
}