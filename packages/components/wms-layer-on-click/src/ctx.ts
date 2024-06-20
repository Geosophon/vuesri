import { PropType } from 'vue'
import { ClickEvent } from './types'
import { NormalObject } from '@vunk/core'


export const props = {
  extras: {
    type: Array as PropType<string[]>,
    default: () => [],
  },

  createQueryParameters: {
    type: Function as PropType<
      (e: __esri.ViewClickEvent) => NormalObject
    >,
    default: undefined,
  },

}


export const emits = {
  click: (e: ClickEvent) => e,
}