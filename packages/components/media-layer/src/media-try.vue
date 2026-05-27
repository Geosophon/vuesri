<script lang="ts" setup>
import { ImageElement, LocalMediaElementSource, VideoElement } from '@vuesri-core/arcgis/4.24'
import { reactiveUtils } from '@vuesri-core/arcgis/4.23'
import { useMediaLayer } from '@vuesri-core/composables'
import { AnyFunc, NormalObject } from '@vunk/core'
import { onUnmounted, shallowRef } from 'vue'
import type { MediaElement } from '@arcgis/core/layers/media/types'
import type Collection from '@arcgis/core/core/Collection'
import type { ResourceHandle } from '@arcgis/core/core/Handles'
import type LayerView from '@arcgis/core/views/layers/LayerView'

const props = defineProps({
  /* 尝试次数 */
  retryTimes: {
    type: Number,
    default: 5,
  },
  /**
   * @description: 重试间隔时间
   */
  retryInterval: {
    type: Number,
    default: 1000,
  },
  
})

const layer = useMediaLayer()
const source = layer.source
const retriesSymbol = '__va_media_layer_retries'

const layerViewRef = shallowRef<LayerView>()
const handles:ResourceHandle[] = []
const retryMap = new WeakMap<
  MediaElement,
  Promise<boolean>
>()


onUnmounted(() => {
  handles.forEach((handle) => {
    handle.remove()
  })
})

handles.push(
  layer.on('layerview-create', (e) => {
    layerViewRef.value = e.layerView
  }),
) 

const whenUpdated = (cb: AnyFunc) => {
  if (!layerViewRef.value) return
  reactiveUtils
    .whenOnce(() => !layerViewRef.value?.updating)
    .then(cb)
}



type RealMediaElement = MediaElement & {
  [retriesSymbol]?: number
  loadStatus: 'failed' | 'loaded'
}

if (source instanceof LocalMediaElementSource) {
  initRetryWatcher(source.elements)
  source.elements.on('change', () => {
    initRetryWatcher(source.elements)
  })
}



function initRetryWatcher (
  elements: Collection<
    MediaElement
>) {
  elements
    .filter((item: RealMediaElement) => {
      return item.loadStatus !== 'loaded'
    })
    .forEach((item: RealMediaElement) => {

      if (retryMap.has(item)) {
        return
      }

      const retryPromise = reactiveUtils.whenOnce(() => item.loadStatus === 'failed')

      retryMap.set(item, retryPromise)

      retryPromise.then(() => {
        whenUpdated(() => {
          const theRetry = elements.find((element) => {
            return element === item
          })
          elements.remove(theRetry)
          
          if (theRetry && (theRetry[retriesSymbol] ?? 0) < props.retryTimes) {
            const newElement = cloneMediaElement(theRetry, {
              [retriesSymbol]: (theRetry[retriesSymbol] ?? 0) + 1,
              image: typeof item['image'] === 'string' ?
                item['image'] + '?t=' + Date.now() :
                item['image'],
              id: theRetry['id'],
            }) as RealMediaElement
   
            setTimeout(() => {
              whenUpdated(() => {
                elements.add(newElement)
              })
            }, props.retryInterval)

            // reactiveUtils
            //   .whenOnce(() => newElement.loadStatus === 'loaded')
            //   .then(() => {
            //     Reflect.deleteProperty(item, retriesSymbol)
            //     const new2Element = cloneMediaElement(item, {
            //       id: item['id'],
            //       image: typeof item['image'] === 'string' ?
            //         item['image'] + '?t=' + Date.now() :
            //         item['image'],
            //     })

            //     setTimeout(() => {
            //       whenUpdated(() => {
            //         elements.add(new2Element)
            //       })
            //       setTimeout(() => {
            //         elements.remove(newElement)
            //       }, 400)
            //     }, props.retryInterval)
            //   })
          }
        })
      })
    })



}


function cloneMediaElement <T extends MediaElement> (
  item: T,
  customOptions:NormalObject = {},
) {
  let instance: T = item
  if (item instanceof ImageElement) {

    instance = new ImageElement({
      image: item.image,
      georeference: item.georeference,
      // animationOptions: item.animationOptions,
      opacity: item.opacity,
    }) as T

  } else if (item instanceof VideoElement) {

    instance = new VideoElement({
      video: item.video,
      georeference: item.georeference,
      opacity: item.opacity,
    }) as T

  }

  for (const key in customOptions) {
    instance[key] = customOptions[key]
  }

  return instance
}

</script>
<template>
  <slot></slot>
</template>
