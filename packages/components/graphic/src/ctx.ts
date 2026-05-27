import { PropType } from 'vue'
import { LoadEvent } from './types'
import { _VaGraphicHitEventsCtx } from '@vuesri-core/components/graphic-hit-events'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type Graphic from '@arcgis/core/Graphic'
import type { GraphicProperties } from '@arcgis/core/Graphic'
import type { GeometryProperties } from '@arcgis/core/geometry/Geometry'
import type Geometry from '@arcgis/core/geometry/Geometry'

export const props = {
  defaultOptions: {
    type: Object as PropType<GraphicProperties>,
    default: () => ({}),
  },

  geometry: {
    type: Object as PropType<Geometry|GeometryProperties|null>,
    default: null,
  },
  symbol: {
    type: Object as PropType<Graphic['symbol']>,
    default: () => ({
      type: 'simple-marker', // autocasts as new SimpleMarkerSymbol()
      color: [226, 119, 40],
    }),
  },
  attributes: {
    type: Object as PropType<Record<string, any>>,
    default: () => ({}),
  },

  visible: {
    type: Boolean,
    default: true,
  },
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: undefined,
  },

  index: {
    type: Number,
    default: undefined,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  ..._VaGraphicHitEventsCtx.emits,
  load: (e: LoadEvent) => e,
}
