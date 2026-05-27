import { UiAddPosition } from '@vuesri-core/shared/types'
import { onActivated, onBeforeUnmount, watchEffect, onDeactivated } from 'vue'
import type DefaultUI from '@arcgis/core/views/ui/DefaultUI'

export const useAddUi = (uix:DefaultUI, component: any, props: {
  orphan?: boolean
  position: UiAddPosition
}) => {
  if (props.orphan) return
  watchEffect(() => {
    uix.add(component, props.position)
  })

  onBeforeUnmount(() => {
    uix.remove(component)
  })

  onActivated(() => {
    uix.add(component, props.position)
  })

  onDeactivated(() => {
    uix.remove(component)
  })
  
  
}