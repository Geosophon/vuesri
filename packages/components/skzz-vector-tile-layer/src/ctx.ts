import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { ClickEvent, LoadEvent } from './types'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'

export const props = {
  ..._VaLayerCtx.props,

  layerName: {
    type: String,
    required: true as const,
  },

  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: () => ({ wkid: 3857 }),
  },

  url: {
    type: String,
    required: true as const,
  },

  token: {
    type: String,
    default: '',
  },



  paint: null,


  /**
   * 可查询的
   */
  queryable: {
    type: Boolean,
    default: false,
  },

}

export const emits = {
  load: (e: LoadEvent) => e,

  click: (e: ClickEvent) => e,
}
