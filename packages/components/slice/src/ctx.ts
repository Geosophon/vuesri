import { PropType } from 'vue'
import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.SliceProperties>,
    default: () => ({}),
  },
  viewModel: {
    type: Object as PropType<__esri.SliceViewModelProperties>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
