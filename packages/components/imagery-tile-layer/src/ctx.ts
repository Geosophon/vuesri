import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { _VaBlendLayerCtx } from '@vuesri-core/components/blend-layer'
import type { TiledImagery } from '@arcgis/core/layers/mixins/TiledImagery'
import type { ImageryTileLayerProperties } from '@arcgis/core/layers/ImageryTileLayer'

export const props = {
  ..._VaLayerCtx.props,
  ..._VaBlendLayerCtx.props,
  defaultOptions: {
    type: Object as PropType<ImageryTileLayerProperties>,
    default: () => ({}),
  },
  url: {
    type: String,
    required: true,
  },
  renderer: {
    type: Object as PropType<TiledImagery['renderer']>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}