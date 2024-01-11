import { Emitter } from 'mitt'
import { MitterEvents as EventsMitterEvents } from  './events/types'
import { MitterEvents as WatchsMitterEvents } from  './watchs/types'
export * from './events/types'
export * from './watchs/types'

export type MitterEvents = EventsMitterEvents & WatchsMitterEvents

export type Mitter = Emitter<MitterEvents>

