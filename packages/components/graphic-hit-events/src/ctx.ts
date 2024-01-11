import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { ClickEvent } from './types'

export const emits = {
  click: (e: ClickEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
