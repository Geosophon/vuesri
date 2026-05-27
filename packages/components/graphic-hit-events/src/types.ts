import { __VaView } from '@vuesri-core/components/view'
import { ReturnVoid } from '@vunk/core'
import type { SceneViewGraphicHit } from '@arcgis/core/views/types'
import type Graphic from '@arcgis/core/Graphic'

export interface ClickEvent extends __VaView.ClickEvent {
  graphic: Graphic
  result: SceneViewGraphicHit | undefined
}
export type OnClick = (e:ClickEvent) => ReturnVoid
