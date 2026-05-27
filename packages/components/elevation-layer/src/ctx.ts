import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { ElevationLayerProperties } from '@arcgis/core/layers/ElevationLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<ElevationLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}