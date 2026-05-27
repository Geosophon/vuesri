import { PropType } from 'vue'
import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
import type { SliceViewModelProperties } from '@arcgis/core/widgets/Slice/SliceViewModel'
import type { SliceProperties } from '@arcgis/core/widgets/Slice'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<SliceProperties>,
    default: () => ({}),
  },
  viewModel: {
    type: Object as PropType<SliceViewModelProperties>,
    default: () => ({}),
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
