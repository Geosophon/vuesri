import { PropType } from 'vue'
import { ChangeEvent, LoadEvent } from './types'
import { _VaFeatureLayerCtx } from '@vuesri-core/components/feature-layer'
import { onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type { FieldProperties } from '@arcgis/core/layers/support/Field'
import type Graphic from '@arcgis/core/Graphic'
import type Collection from '@arcgis/core/core/Collection'

export const props = {
  ..._VaFeatureLayerCtx.props,
  source: {
    type: [Object, Array] as PropType<Collection<Graphic>|Graphic[]>,
    required: true,
    default: () => [],
  },
  fields: {
    type: Array as PropType<FieldProperties[]>,
    required: true,
    default: () => [],
  },
  geometryType: {
    type: String as PropType<FeatureLayer['geometryType']>,
    default: 'point',
    required: true,
  },
  objectIdField: {
    type: String,
    default: 'ObjectID',
  },

  forceUpdate: {
    type: Boolean,
    default: false,
  },
}

export const emits = {
  ..._VaFeatureLayerCtx.emits,
  change: (e: ChangeEvent) => e,
  load: (e: LoadEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
