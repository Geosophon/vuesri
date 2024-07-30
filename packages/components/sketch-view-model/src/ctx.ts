import { PropType } from 'vue'
import { LoadEvent } from './types'

export const props = {
  /**
   * @property
   * @description
   * sketchViewModel.layer 当前操作图层
   */
  layer: {
    type: Object as PropType<__esri.GraphicsLayer>,
    default: undefined,
  },

  /**
   * @description
   * 图层要素 sketchViewModel.layer.graphics
   */
  modelValue: {
    type: Array as PropType<__esri.Graphic[]>,
    default: () => ([]),
  },

  /**
   * @description
   * 是否支持绘制多个要素
   */
  multiple: {
    type: Boolean,
    default: true,
  },



  
}

export const emits = {
  load: (e: LoadEvent) => e,
  'update:modelValue': (e: __esri.Graphic[]) => e,
} 
