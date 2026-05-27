import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { PopupTemplateProperties } from '@arcgis/core/PopupTemplate'

export const props = {
  defaultOptions: {
    type: Object as PropType<PopupTemplateProperties>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}