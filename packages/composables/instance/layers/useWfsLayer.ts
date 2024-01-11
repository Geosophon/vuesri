import { inject } from 'vue'

export function useWfsLayer () {
  const layer = inject<__esri.WFSLayer>('vaWfsLayer')
  if (!layer) {
    throw new Error('The component which use useWfsLayer() must be in a WfsLayer component')
  }
  return layer
}
