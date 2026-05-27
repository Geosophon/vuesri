import { ToggleHandler } from '@vunk/core/shared/utils-class'
import type { ResourceHandle } from '@arcgis/core/core/Handles'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

type AllowedView = MapView | SceneView

export class ViewpointSyncHandler extends ToggleHandler {
  originView: AllowedView
  targetView: AllowedView
  handler: ResourceHandle | null
  constructor (
    originView: AllowedView, 
    targetView: AllowedView,
  ) {
    super()
    this.originView = originView
    this.targetView = targetView
  }
  add () {
    if (this.handler) {
      return
    }
    this.handler = this.originView.watch(
      'viewpoint', (newValue) => {
        this.targetView.viewpoint = newValue
      },
    )
    this.removeHandler = () => {
      this.handler?.remove()
      this.handler = null
    }
  }
}
