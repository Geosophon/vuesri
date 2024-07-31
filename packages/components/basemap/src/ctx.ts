import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  baseLayers: {
    type: Array as PropType<__esri.CollectionProperties<__esri.LayerProperties>| __esri.LayerProperties[]>,
    default: () => [],
  },
  spatialReference: {
    type: Object as PropType<__esri.SpatialReferenceProperties>,
    default: undefined,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
  defaultOptions: {
    type: Object as PropType<__esri.BasemapProperties>,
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
  }
}

export const emits = {
  load: (e: LoadEvent) => e,
}