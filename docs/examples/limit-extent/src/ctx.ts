import { PropType } from 'vue'
import type Extent from "@arcgis/core/geometry/Extent";

export const props = {
  limitExtent: {
    type: Object as PropType<Extent>,
    default: undefined,
  },
}
