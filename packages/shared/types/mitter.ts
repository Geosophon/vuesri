import { Emitter } from 'mitt'

export type EmitterValue<T> = T extends Emitter<infer V> ? V : never
