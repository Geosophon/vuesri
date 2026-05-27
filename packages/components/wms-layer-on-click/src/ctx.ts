import { PropType } from 'vue'
import { ClickEvent } from './types'
import { NormalObject } from '@vunk/core'
import type { ClickEvent as ViewClickEvent } from '@arcgis/core/views/input/types'

export const props = {
  extras: {
    type: Array as PropType<string[]>,
    default: () => [],
  },

  createQueryParameters: {
    type: Function as PropType<
      (e: ViewClickEvent) => NormalObject
    >,
    default: undefined,
  },

}


export const emits = {
  click: (e: ClickEvent) => e,
}