<script lang="ts" setup>
import { useParentView, useView } from '@vuesri-core/composables'
import { computed, onBeforeUnmount, PropType } from 'vue'
import { AnyFunc } from '@vunk/core'
import { _ViewUtils } from '@vuesri-core/components/view'

const syncInitSymbol = '__va_derived_scene_view_sync_init__'
type AllowedView = __esri.SceneView | __esri.MapView

const props = defineProps({
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
})

const ViewpointSyncHandler = _ViewUtils.ViewpointSyncHandler

const pView = useParentView() as AllowedView & {
  [syncInitSymbol]: Map<AllowedView, AnyFunc>
}
if (!pView[syncInitSymbol]) {
  pView[syncInitSymbol] = new Map()
}

const cView = useView() as __esri.SceneView
const pViewWatcher = new ViewpointSyncHandler(pView, cView)
const cViewWatcher = new ViewpointSyncHandler(cView, pView)

const isTwoWay = computed(() => props.synchronization === 'two-way')

initPViewToCView()

function initPViewToCView () {
  cViewWatcher.remove()
  if (pViewWatcher.handler) {
    return
  }
  pViewWatcher.add()
  if (!isTwoWay.value) {
    return
  }
  const cInteractHandlers = cView.watch('interacting, animation', (v) => {
    if (v) {
      pViewWatcher.remove()
      pView[syncInitSymbol].forEach((init, view) => {
        if (view !== cView) init()
      })
      cInteractHandlers.remove()
    }
  })
}

pView[syncInitSymbol].set(cView, () => initPViewToCView())


const pHandler = pView.watch('interacting, animation', (newValue) => {
  if (!newValue) {
    return
  }
  initPViewToCView()
})



onBeforeUnmount(() => {
  pHandler.remove()
})


if (isTwoWay.value) {
  const cHandler = cView.watch('interacting, animation', (newValue) => {
    if (!newValue) {
      return
    }

    if (cViewWatcher.handler) {
      return
    }

    cViewWatcher.add()

    const pInteractHandlers = pView.watch('interacting, animation', (v) => {
      if (v) {
        cViewWatcher.remove()
        pInteractHandlers.remove()
      }
    })

  })

  onBeforeUnmount(() => {
    cHandler.remove()
  })
}





</script>
<template>
  <slot></slot>
</template>
