import { useView } from '@vuesri-core/composables'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export const useViewCursorToggle = (
  cursor: string = 'crosshair',
) => {
  const view = useView() as MapView | SceneView

  class ToggleCursorHandler extends ToggleHandler {
    cursor: string  = cursor

    add () {

      view.container.style.cursor = this.cursor
      
      this.removeHandler = () => {
        view.container.style.removeProperty('cursor')
      }
    }
  }

  const toggleCursorHandler = new ToggleCursorHandler()

  return {
    viewCursorAdd: () => {
      toggleCursorHandler.add()
    },
    viewCursorRemove: () => {
      toggleCursorHandler.remove()
    },

  }
}