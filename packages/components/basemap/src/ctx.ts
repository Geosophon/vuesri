import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { BasemapProperties } from '@arcgis/core/Basemap'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'
import type { LayerProperties } from '@arcgis/core/layers/Layer'
import type { ReadonlyArrayOrCollection } from '@arcgis/core/core/Collection'

export const props = {
  baseLayers: {
    type: Array as PropType<ReadonlyArrayOrCollection<LayerProperties>| LayerProperties[]>,
    default: () => [],
  },
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: undefined,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
  defaultOptions: {
    type: Object as PropType<BasemapProperties>,
    default: () => ({}),
  },
  thumbnailUrl: {
    type: String,
    default: '',
  },


  /**
   * @description
   * if true, 组件卸载时底图不会还原
   */
  keepAlive: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}