import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaSceneViewCtx } from '@vuesri-core/components/scene-view'

export const props = {
  ..._VaSceneViewCtx.props,
  
  /**
   * @property 
   */
  pointerEvents: {
    type: String as PropType<'none'|'auto'>,
    default: 'none',
  },

  /**
   * @description
   * 选择单项或双向同步
   */
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
  
}

export const emits = {
  load: (e: LoadEvent) => e,
}