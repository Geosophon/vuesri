import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type { TileInfoProperties } from '@arcgis/core/layers/support/TileInfo'

export const props = {
  url: {
    type: String,
    required: true as const,
  },
  format: {
    type: String,
    default: 'png',
  },
  transparent: {
    type: Boolean,
    default: true,
  },
  tileInfo: {
    type: Object as PropType<TileInfoProperties>,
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