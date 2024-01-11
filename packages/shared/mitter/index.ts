import { Emitter } from 'mitt'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { AnyFunc } from '@vunk/core'
import { EmitterValue } from '@vuesri/core'

export const createMitterToggleHandler = <
  T extends Emitter<any>,
>(mitter: T) => {
 
  return class MitterToggleHandler<K extends keyof EmitterValue<T>> extends ToggleHandler {
    declare removeHandler: AnyFunc | null
    name: K
    handler: AnyFunc
    cacheData: any

    constructor (name: K, handler: (e: EmitterValue<T>[K]) => void) {
      super()
      this.name = name
      this.handler = handler
    }
    add () {
      mitter.on(this.name, this.handler)
      this.removeHandler = () => mitter.off(this.name, this.handler)
    }
  }
}


