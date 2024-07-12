import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
import { PropType } from 'vue'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<__esri.DirectLineMeasurement3DProperties>,
    default: () => ({} as __esri.DirectLineMeasurement3DProperties),
  },
  visible: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
