import type { PointerMoveEvent as ViewPointerMoveEvent, ClickEvent as ViewClickEvent } from '@arcgis/core/views/input/types'
import type { ViewHitTestResult } from '@arcgis/core/views/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export interface BaseViewMouseEvent {
  view: MapView | SceneView
  hitTestResult: ViewHitTestResult
}

export interface ClickEvent extends BaseViewMouseEvent {
  event: ViewClickEvent
}

export interface PointerMoveEvent extends BaseViewMouseEvent {
  event: ViewPointerMoveEvent
}

export type MitterEvents = {
  click: ClickEvent
  'pointer-move': PointerMoveEvent
}
