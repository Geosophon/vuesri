import { PropType } from 'vue'
import { loadEvent } from './types'

export const props = {
  navigationMode: {
    type: String as PropType<__esri.NavigationToggleViewModelProperties['navigationMode']>,
    default: undefined,
  },
}

export const emits = {
  load: (e: loadEvent) => e,
}