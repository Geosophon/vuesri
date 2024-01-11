import { UiAddPosition } from '@vuesri-core/shared'
import { PropType } from 'vue'
export const props = {
  geometry: {
    type: Object as PropType<__esri.Geometry>,
    default: undefined,
  },
  visible: {
    type: Boolean,
    default: true,
  },
  outContainsShow: {
    type: Boolean,
    default: false,
  },
  
  position: {
    type: [String, Object] as PropType<UiAddPosition>,
    default: 'manual' as UiAddPosition,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
}