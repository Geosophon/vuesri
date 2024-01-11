import { PropType } from 'vue'
import { LoadEvent } from './types'
export const props = {
  defaultOptions: {
    type: Object as PropType<__esri.PopupTemplateProperties>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}