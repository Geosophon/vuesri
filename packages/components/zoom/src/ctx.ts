import { _VaViewUiCtx } from '@vuesri-core/components/view-ui'
import { LoadEvent } from './types'
import { PropType } from 'vue'
import type { ZoomProperties } from '@arcgis/core/widgets/Zoom'

export const props = {
  ..._VaViewUiCtx.props,
  defaultOptions: {
    type: Object as PropType<ZoomProperties>,
    default: () => ({} as ZoomProperties),
  },
  visible: {
    type: Boolean,
    default: true,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}