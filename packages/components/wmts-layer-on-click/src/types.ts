
import { ReturnVoid } from '@vunk/core'
import { __VaView } from '@vuesri-core/components/view'
import type { RequestResponse } from '@arcgis/core/request/types'

export type ClickEvent  = __VaView.MitterEvents['click'] & {
  requestResponse?: RequestResponse<any>
}

export type OnClick = (e: ClickEvent) => ReturnVoid

export {}
