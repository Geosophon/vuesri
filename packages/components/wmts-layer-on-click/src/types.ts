
import { ReturnVoid } from '@vunk/core'
import { __VaView } from '@vuesri-core/components/view'

export type ClickEvent  = __VaView.MitterEvents['click'] & {
  requestResponse?: __esri.RequestResponse
}

export type OnClick = (e: ClickEvent) => ReturnVoid

export {}
