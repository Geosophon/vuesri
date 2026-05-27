import { PropType } from 'vue'
import { LoadEvent } from './types'
import type Graphic from '@arcgis/core/Graphic'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'

export const props = {
  /**
   * @property
   * @description
   * sketchViewModel.layer 当前操作图层
   */
  layer: {
    type: Object as PropType<GraphicsLayer>,
    default: undefined,
  },

  /**
   * @description
   * 图层要素 sketchViewModel.layer.graphics
   */
  modelValue: {
    type: Array as PropType<Graphic[]>,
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
  'update:modelValue': (e: Graphic[]) => e,
} 
