import { _VaLayerCtx } from '@vuesri-core/components/layer'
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
  /**
   * TILEMATRIX
   */
  tileMatrixSetId: {
    type: String,
    default: 'EPSG:4326',
  },

  tileInfo: {
    type: Object as PropType<__esri.TileInfo>,
    default: () => ({}),
  },

  fullExtent: {
    type: Object as PropType<__esri.Extent>,
    required: true as const,
  },

}

export const emits = {
}