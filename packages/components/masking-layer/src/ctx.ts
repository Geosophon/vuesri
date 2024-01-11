import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
export const props = {
  ..._VaLayerCtx.props,
  color: {
    type: Array as PropType<number[]>,
    default: () => [0, 0, 0, 0.7],
  },
  geometry: {
    type: Object as PropType<__esri.Geometry>,
    default: undefined,
  },
  distance: {
    type: Number,
    default: 24,
  },
  tileInfo: {
    type: Object as PropType<__esri.TileInfo>,
    default: undefined,
  },
  spatialReference: {
    type: Object as PropType<__esri.SpatialReferenceProperties>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}