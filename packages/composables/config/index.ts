import { esriConfig } from '@vuesri-core/arcgis'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { onBeforeUnmount } from 'vue'
import type { RequestInterceptor } from '@arcgis/core/request/types'

class InterceptorToggleHandler extends ToggleHandler {
  interceptor: RequestInterceptor
  constructor (interceptor: RequestInterceptor) {
    super()
    this.interceptor = interceptor
  }
  add () {
    if (!esriConfig.request.interceptors) {
      esriConfig.request.interceptors = []
    }
    esriConfig.request.interceptors?.unshift(this.interceptor)

    this.removeHandler = () => {
      const index = esriConfig.request.interceptors?.indexOf(this.interceptor)
      if (index !== undefined && index !== -1) {
        esriConfig.request.interceptors?.splice(index, 1)
      }
    }
  }
}

export const useRequestInterceptor = (
  interceptor: RequestInterceptor,
) => {
  const interceptorToggle = new InterceptorToggleHandler(interceptor)
  onBeforeUnmount(() => {
    interceptorToggle.remove()
  })
  return {
    interceptorToggle,
  }
}