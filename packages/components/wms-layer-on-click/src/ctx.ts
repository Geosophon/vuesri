import { PropType } from 'vue'
import { ClickEvent } from './types'


export const props = {
  extras: {
    type: Array as PropType<string[]>,
    default: () => [],
  },

}


export const emits = {
  click: (e: ClickEvent) => e,
}