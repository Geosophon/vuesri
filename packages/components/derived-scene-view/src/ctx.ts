import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  pointerEvents: {
    type: String as PropType<'none'|'auto'>,
    default: 'none',
  },

  /**
   * 视图双向同步
   */
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
  
}

export const emits = {
  load: (e: LoadEvent) => e,
}