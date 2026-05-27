import { inject } from 'vue'
import type PopupTemplate from '@arcgis/core/PopupTemplate'

export function usePopupTemplate () {
  const instance = inject<PopupTemplate>('vaPopupTemplate')
  if (!instance) {
    throw new Error('The component which use usePopupTemplate() must be in a PopupTemplate component')
  }
  return instance
}
