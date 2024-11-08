import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent , NavigationMode } from './types'
import { PropType } from 'vue'

export const props = {
  ..._VaViewUiCtx.props,
  visible: {
    type: Boolean,
    default: true,
  },
  navigationMode: {
    type: String as PropType<NavigationMode>,
    default: 'pan',
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}