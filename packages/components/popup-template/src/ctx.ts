import { PropType } from 'vue'
import { LoadEvent } from './types'
import type PopupTemplate from '@arcgis/core/PopupTemplate'
import type { PopupTemplateProperties } from '@arcgis/core/PopupTemplate'

export const props = {
  defaultOptions: {
    type: Object as PropType<PopupTemplateProperties>,
    default: () => ({}),
  },
  title: {
    type: [String, Function, Promise] as PropType<PopupTemplate['title']>,
    default: '',
  },
  orphan: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}