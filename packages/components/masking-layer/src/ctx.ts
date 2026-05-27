import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type TileInfo from '@arcgis/core/layers/support/TileInfo'
import type Geometry from '@arcgis/core/geometry/Geometry'

export const props = {
  ..._VaLayerCtx.props,
  color: {
    type: Array as PropType<number[]>,
    default: () => [0, 0, 0, 0.7],
  },
  geometry: {
    type: Object as PropType<Geometry>,
    default: undefined,
  },
  distance: {
    type: Number,
    default: 24,
  },
  tileInfo: {
    type: Object as PropType<TileInfo>,
    default: undefined,
  },
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: undefined,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}