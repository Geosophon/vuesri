import { PropType } from 'vue'
import { _VaWmtsLayerCtx } from '@vuesri-core/components/wmts-layer'
import { pickObject } from '@vunk/core/shared/utils-object'
export const props = {
  ...pickObject(_VaWmtsLayerCtx.props, {
    excludes: ['url'],
  }), 
  type: {
    type: String as PropType<
      'img_c'|'vec_c'|'ter_c'|'img_w'|'vec_w'|'ter_w'|
      'cia_c'|'cva_c'|'cta_c'|'cia_w'|'cva_w'|'cta_w'
    >,
    default: 'img_c',
  },
  token: {
    type: String,
    // 天地图 tk 由使用方传入，不要在库里内置（会被打进产物、也会泄露）
    default: '',
  },
}

export const emits = {
  ..._VaWmtsLayerCtx.emits, 
}
