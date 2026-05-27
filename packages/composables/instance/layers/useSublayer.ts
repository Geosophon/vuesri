import { inject } from 'vue'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'

export function useSublayer () {
  const instance = inject<Sublayer>('vaSublayer')
  if (!instance) {
    throw new Error('The component which use useSublayer() must be in a  Sublayer component')
  }
  return instance
}
