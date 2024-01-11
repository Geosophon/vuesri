import { ReturnVoid } from '@vunk/core'
import { __VaBasemap } from '@vuesri-core/components/basemap'
export type LoadEvent = __VaBasemap.LoadEvent
export type OnLoad = (e:LoadEvent) => ReturnVoid
export type Type = 'img_c' | 'vec_c' | 'ter_c' | 'img_w' | 'vec_w' | 'ter_w'