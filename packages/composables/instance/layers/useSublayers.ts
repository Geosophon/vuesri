import { inject } from 'vue'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'
import type Collection from '@arcgis/core/core/Collection'

export function useSublayers () {
  const instance = inject<Collection<Sublayer>>('vaSublayers')
  if (!instance) {
    throw new Error('The component which use useSublayers() must be in a has Sublayers component')
  }
  return instance
}
