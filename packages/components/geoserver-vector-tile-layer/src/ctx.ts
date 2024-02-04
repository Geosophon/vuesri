import { _VaLayerCtx } from '@vuesri-core/components/layer'
import type { AnyLayer } from 'mapbox-gl'
import { PropType } from 'vue'

export const props = {
  ..._VaLayerCtx.props,
  url: {
    type: String,
    required: true as const,
  },

  layerId: {
    type: String,
    required: true as const,
  },

  tileMatrixSetId: {
    type: String,
    default: 'EPSG:3857',
  },

  defaultLayerOptions: {
    type: Object as PropType<Partial<AnyLayer>>,
    default: () => ({}),
  },

  tileInfo: {
    type: Object as PropType<__esri.TileInfo>,
    default: undefined,
  },

  optionsFromCapabilities: {
    type: Boolean,
    default: false,
  },

  fullExtent: {
    type: Object as PropType<__esri.Extent>,
    default: undefined,
  },

}

export const emits = {
}