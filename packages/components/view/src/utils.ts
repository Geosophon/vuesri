import { ToggleHandler } from '@vunk/core/shared/utils-class'

type AllowedView = __esri.MapView | __esri.SceneView

export class ViewpointSyncHandler extends ToggleHandler {
  originView: AllowedView
  targetView: AllowedView
  handler: __esri.WatchHandle | null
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
