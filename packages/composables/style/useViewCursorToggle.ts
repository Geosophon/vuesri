import { useView } from '@vuesri-core/composables'
import { ToggleHandler } from '@vunk/core/shared/utils-class'




export const useViewCursorToggle = (
  cursor: string = 'crosshair',
) => {
  const view = useView() as __esri.MapView | __esri.SceneView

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