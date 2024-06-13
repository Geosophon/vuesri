<script lang="ts" setup>
import { useParentView, useView } from '@vuesri-core/composables'
import { computed, onBeforeUnmount, PropType } from 'vue'
import { ToggleHandler } from '@vunk/shared/class'
import { AnyFunc } from '@vunk/core'

const syncInitSymbol = '__va_derived_scene_vie_sync_init__'
type AllowedView = __esri.SceneView | __esri.MapView


class ViewpointSyncHandler extends ToggleHandler {
  originView: AllowedView
  targetView: AllowedView
  handler: __esri.WatchHandle | null
  constructor (
    originView: AllowedView, 
    targetView: AllowedView,
  ) {
    super()
    this.originView = originView
    this.targetView = targetView
  }
  add () {
    if (this.handler) {
      return
    }
    this.handler = this.originView.watch(
      'viewpoint', (newValue) => {
        this.targetView.viewpoint = newValue
      },
    )
    this.removeHandler = () => {
      this.handler?.remove()
      this.handler = null
    }
  }
}

const props = defineProps({
  synchronization: {
    type: String as PropType<'one-way'|'two-way'>,
    default: 'one-way',
  },
})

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
