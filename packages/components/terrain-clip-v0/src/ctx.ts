import { PropType } from 'vue'

export const props = {
  graphics: {
    type: Object as PropType<__esri.Graphic[]>,
    default: [],
  },
}

export const emits = {
  'update:createPolygon': null,
}