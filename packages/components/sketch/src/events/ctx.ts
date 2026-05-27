import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { PropType } from 'vue'
import type { CreateEvent, UpdateEvent } from '@arcgis/core/widgets/Sketch/types'
import type Graphic from '@arcgis/core/Graphic'
import type Collection from '@arcgis/core/core/Collection'

export const props = {
  modelValue: {
    type: [Array, Object] as PropType<Graphic[]|Collection<Graphic>>,
    default: () => [],
  },
  multiple: {
    type: Boolean,
    default: true,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  'update:modelValue': (e: Collection<Graphic> | Graphic[]) => e,
  'complete': (e:  CreateEvent | UpdateEvent) => e,
  'update': (e: UpdateEvent) => {
    e
    return true
  },
  'create': (e: CreateEvent) => {
    e
    return true
  },
}

export const createOnEmits = onEmitsFactory(emits)