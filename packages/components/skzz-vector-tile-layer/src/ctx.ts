import { PropType } from 'vue'
import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { LoadEvent } from './types'

export const props = {
  ..._VaLayerCtx.props,

  layerName: {
    type: String,
    required: true as const,
  },

  spatialReference: {
    type: Object as PropType<__esri.SpatialReferenceProperties>,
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

}

export const emits = {
  load: (e: LoadEvent) => e,
}
