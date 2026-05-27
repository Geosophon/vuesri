import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'
import type { TileLayerProperties } from '@arcgis/core/layers/TileLayer'

export const props = {
  ..._VaLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<TileLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    default: '',
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}