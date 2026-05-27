import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
import { PropType } from 'vue'
import type { DirectLineMeasurement3DProperties } from '@arcgis/core/widgets/DirectLineMeasurement3D'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<DirectLineMeasurement3DProperties>,
    default: () => ({} as DirectLineMeasurement3DProperties),
  },
  visible: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
