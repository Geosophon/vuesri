import { __VaView } from '@vuesri-core/components/view'
import { ReturnVoid } from '@vunk/core'

export interface ClickEvent extends __VaView.ClickEvent {
  graphic: __esri.Graphic
  result: __esri.GraphicHit | undefined
}
export type OnClick = (e:ClickEvent) => ReturnVoid
