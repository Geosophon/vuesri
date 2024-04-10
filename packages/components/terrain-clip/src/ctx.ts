import { PropType } from 'vue'
import { Status } from './types' 

export const props = {
  status: {
    type: String as PropType<Status>,
    default: 'complete',
  },
  viewModelPolygonSymbol: {
    type: Object as PropType<__esri.SketchViewModel['polygonSymbol']>,
  },

  modelValue: {
    type: Object as PropType<__esri.Graphic[]>,
    default: () => [],
  },
}

export const emits = {
  'update:status': null,
  'update:modelValue': null,
}
