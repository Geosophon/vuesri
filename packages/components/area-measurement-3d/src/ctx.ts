import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
import { PropType } from 'vue'
import type { AreaMeasurement3DProperties } from '@arcgis/core/widgets/AreaMeasurement3D'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<AreaMeasurement3DProperties>,
    default: () => ({} as AreaMeasurement3DProperties),
  },
  visible: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}
