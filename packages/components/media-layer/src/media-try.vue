<script lang="ts" setup>
import { ImageElement, LocalMediaElementSource, VideoElement } from '@vuesri-core/arcgis/4.24'
import { reactiveUtils } from '@vuesri-core/arcgis/4.23'
import { useMediaLayer } from '@vuesri-core/composables'
import { AnyFunc, NormalObject } from '@vunk/core'
import { onUnmounted, shallowRef } from 'vue'

const layer = useMediaLayer()
const source = layer.source
const retriesSymbol = '__va_media_layer_retries'

const layerViewRef = shallowRef<__esri.LayerView>()
const handles:__esri.Handle[] = []
const retryHandles = new Map<
  __esri.MediaElement,
  __esri.WatchHandle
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



type RealMediaElement = __esri.MediaElement & {
  [retriesSymbol]?: number
  loadStatus: 'failed' | 'loaded'
}

if (source instanceof LocalMediaElementSource) {
  initRetryWatcher(source.elements)
  source.elements.on('change', () => {
    setTimeout(() => {
      initRetryWatcher(source.elements)
    }, 600)
  })
}



function initRetryWatcher (
  elements: __esri.Collection<
    __esri.MediaElement
>) {
  for (const handle of retryHandles.values()) {
    handle.remove()
  }
  retryHandles.clear()

  elements
    .filter((item: RealMediaElement) => {
      return item.loadStatus !== 'loaded'
    })
    .forEach((item: RealMediaElement) => {
      const currentWatcher = reactiveUtils.watch(
        () => item.loadStatus,
        (v) => {
          if (v !== 'failed') {
            currentWatcher.remove()
            retryHandles.delete(item)
            return
          }
          whenUpdated(() => {
            const theRetry = elements.find((element) => {
              return element === item
            })

            if (theRetry && (theRetry[retriesSymbol] ?? 0) < 3) {
              elements.remove(theRetry)
              const newElement = cloneMediaElement(theRetry, {
                [retriesSymbol]: (theRetry[retriesSymbol] ?? 0) + 1,
              })
              elements.add(newElement)
            }
          })
       
        },
        {
          once: true,
        },
      )

      retryHandles.set(item, currentWatcher)

    })

 
}


function cloneMediaElement <T extends __esri.MediaElement> (
  item: T,
  customOptions:NormalObject = {},
) {
  let instance: T = item
  if (item instanceof ImageElement) {

    instance = new ImageElement({
      image: item.image,
      georeference: item.georeference,
      animationOptions: item.animationOptions,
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
