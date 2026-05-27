import { _VaLayerCtx } from '@vuesri-core/components/layer'
import { NormalObject } from '@vunk/core'
import type { AnyLayer } from 'mapbox-gl'
import { PropType } from 'vue'
import type Extent from '@arcgis/core/geometry/Extent'
import type TileInfo from '@arcgis/core/layers/support/TileInfo'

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

  /**
   * @description
   * If `true`, the layer will be created from the capabilities of the service.
   */
  optionsFromCapabilities: {
    type: Boolean,
    default: false,
  },


  /**
   * @description
   * 边界情况下，可以自定义 tileInfo
   */
  tileInfo: {
    type: Object as PropType<TileInfo>,
    default: undefined,
  },


  /**
   * @description
   * 边界情况下，可以自定义 fullExtent
   */
  fullExtent: {
    type: Object as PropType<Extent>,
    default: undefined,
  },


  /**
   * @description
   * 自定义参数
   */
  customParameters: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },
}

export const emits = {
}