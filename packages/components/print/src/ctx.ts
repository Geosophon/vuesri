import { UiAddPosition } from '@vuesri-core/shared/types'
import { PropType } from 'vue'
import { LoadEvent } from './types'
import type { PrintProperties } from '@arcgis/core/widgets/Print'

export const props = {
  /**
   * @link
   * https://developers.arcgis.com/javascript/latest/api-reference/esri-widgets-Print.html#constructors-summary
   * 
   */
  defaultOptions: {
    type: Object as PropType<PrintProperties>,
    default: () => ({}),
  },
  position: {
    type: String as PropType<UiAddPosition>,
    default: 'top-right' as UiAddPosition,
  },
  orphan: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  load: (e: LoadEvent) => e,
}