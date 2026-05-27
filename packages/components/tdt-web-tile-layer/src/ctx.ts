import { PropType } from 'vue'
import { _VaWebTileLayerCtx } from '@vuesri-core/components/web-tile-layer'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/4490'
import type { SpatialReferenceProperties } from '@arcgis/core/geometry/SpatialReference'

export const props = {
  ..._VaWebTileLayerCtx.props,
  type: {
    type: String as PropType<
      'img_c'|'vec_c'|'ter_c'|'img_w'|'vec_w'|'ter_w'|
      'cia_c'|'cva_c'|'cta_c'|'cia_w'|'cva_w'|'cta_w'
    >,
    default: 'img_c',
  },
  spatialReference: {
    type: Object as PropType<SpatialReferenceProperties>,
    default: () => ({
      wkid: 4326,
    }), 
  },
  token: {
    type: String,
    default: 'f0175927031c1e12cb804b0c3b8cce4d',
  },
  minScale: {
    type: Number,
    default: levelToScale[1],
  },
  maxScale: {
    type: Number,
    default: levelToScale[18],
  },

  tileInfoVersion: {
    type: Number,
    default: 2,
  },

  baseUrlTemplate: {
    type: String,
    default: 'https://{subDomain}.tianditu.gov.cn',
  },
}

export const emits = {
  ..._VaWebTileLayerCtx.emits,
}