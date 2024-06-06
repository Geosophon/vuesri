import { PropType } from 'vue'
import { LoadEvent } from './types'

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
    type: Object as PropType<__esri.TileInfoProperties>,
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