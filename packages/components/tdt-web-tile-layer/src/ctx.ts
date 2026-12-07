import { PropType } from 'vue'
import { _VaWebTileLayerCtx } from '@vuesri-core/components/web-tile-layer'
import { levelToScale } from '@vuesri-core/shared/config/tile-info/4490'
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
    type: Object as PropType<__esri.SpatialReferenceProperties>,
    default: () => ({
      wkid: 4326,
    }), 
  },
  token: {
    type: String,
    // 天地图 tk 由使用方传入，不要在库里内置（会被打进产物、也会泄露）
    default: '',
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