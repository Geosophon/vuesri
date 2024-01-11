import { PropType } from 'vue'
import { ClickEvent } from './types'
export const props = {
  modelValue: {
    type: Object as PropType<unknown>,
    default: () => ({}),
  },
}

export const emits = {
  click: (e: ClickEvent) => e,
}
