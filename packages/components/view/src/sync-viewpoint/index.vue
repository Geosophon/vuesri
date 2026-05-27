<script lang="ts" setup>
import { useParentView, useView } from '@vuesri-core/composables'
import { computed, onBeforeUnmount, onMounted, PropType } from 'vue'
import { AnyFunc } from '@vunk/core'
import { ViewpointSyncHandler } from './utils'
import type MapView from '@arcgis/core/views/MapView'
import type SceneView from '@arcgis/core/views/SceneView'

type AllowedView = SceneView | MapView

const props = defineProps({
  syncKey: {
    type: String,
    default: '__va_derived_view_sync_init__',
  },
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
})

const syncInitSymbol = props.syncKey as '__va_derived_view_sync_init__'


const pView = useParentView() as AllowedView & {
  [syncInitSymbol]: Map<AllowedView, AnyFunc>
}
if (!pView[syncInitSymbol]) {
  pView[syncInitSymbol] = new Map()
}

const cView = useView() as AllowedView
const pViewWatcher = new ViewpointSyncHandler(pView, cView)
const cViewWatcher = new ViewpointSyncHandler(cView, pView)
onBeforeUnmount(() => {
  pViewWatcher.remove()
  cViewWatcher.remove()
})

const isTwoWay = computed(() => props.synchronization === 'two-way')

onMounted(() => {
  cView.when(() => {
    pView.viewpoint && (cView.viewpoint = pView.viewpoint)
  })
})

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
onBeforeUnmount(() => {
  pView[syncInitSymbol].delete(cView)
})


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
