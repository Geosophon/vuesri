<script lang="ts">
import { props, emits, createEventsBindProps, createEventsOnEmits } from './ctx'
import { defineComponent, inject, onMounted, onUnmounted, provide, ref, watch, watchEffect } from 'vue'
import { useView } from '@vuesri-core/shared/use'
import { GraphicsLayer, Sketch } from '@vuesri-core/arcgis'
import { _VaViewUiUse } from '@vuesri-core/components/view-ui'
import Events from './events/index.vue'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import type Graphic from '@arcgis/core/Graphic'
import type layersGraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export default defineComponent({
  name: 'VaSketch',
  components: {
    Events,
  },
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView | SceneView
    const map = view.map
    let layer = inject('vaGraphicsLayer', null) as unknown as layersGraphicsLayer
    if (!layer) { // 如果不存在graphicsLayer 则生成一个
      layer = new GraphicsLayer()
      map.add(layer)
      onUnmounted(() => {
        map.remove(layer)
      })
    }
    
    const eventsBindProps = createEventsBindProps(props)
    const eventsOnEmits = createEventsOnEmits(emit)

    
    /* init */
    function replaceLayerGraphics (gs: Graphic[]) {
      layer.removeAll()
      layer.addMany(gs)
    }

    watch(() => props.modelValue, (v, ov) => {
    
      let update = false
      if (v.length === ov.length) {
        
        for (let i = 0; i < v.length; i++) {
          if (v[i] !== ov[i]) {
            update = true
            break
          }
        }
      } else {
        update = true
      }

      
      if (update) {
        replaceLayerGraphics([...v])
      }
     
    })

    if (props.modelValueInitFrom === 'layerGraphics') {
      // 替换后触发 watch
      emit('update:modelValue', layer.graphics)
    } else {
      replaceLayerGraphics(props.modelValue as Graphic[])
    }
    /* init end */

    // data
    const sketchNode = ref()
    const ready = ref(false)


    // core

    class GroundLayerHiddenToggle extends ToggleHandler {
      private toggleVisible () {
        map.ground.layers.forEach(item => {
          item.visible = !item.visible
        })
      }
      add () {
        this.toggleVisible()
        this.removeHandler = this.toggleVisible.bind(this)
      }
    }
    const groundLayerHiddenToggle = new GroundLayerHiddenToggle()
    
    onMounted(() => {
      const sketch = new Sketch({
        container: sketchNode.value,
        view,
        layer,
        creationMode: 'single',
        ...props.defaultOptions,
      })

      watchEffect(() => {
        if (props.visibleElements) {
          sketch.visibleElements = props.visibleElements
        }
        
      })

      watchEffect(() => {
        if (props.viewModelPointSymbol) {
          sketch.viewModel.pointSymbol = props.viewModelPointSymbol
        }
      })
      watchEffect(() => {
        if (props.viewModelPolylineSymbol) {
          sketch.viewModel.polylineSymbol = props.viewModelPolylineSymbol
        }
      })
      watchEffect(() => {
        if (props.viewModelPolygonSymbol) {
          sketch.viewModel.polygonSymbol = props.viewModelPolygonSymbol
        }
      })
      watchEffect(() => {
        if (props.viewModelActiveFillSymbol) {
          sketch.viewModel.activeFillSymbol = props.viewModelActiveFillSymbol
        }
      })

      watchEffect(() => {
        if (!props.availableCreatureTools) return
        sketch.availableCreateTools = props.availableCreatureTools
      })
      onUnmounted(() => {
        sketch.destroy()
      })
      _VaViewUiUse.useAddUi(view.ui, sketch, props)
      provide('vaGraphicsLayer', layer)
      provide('vaSketch', sketch)
      ready.value = true


      /* 
        fix: LocalElevationLayer 
        奇怪的bug: 本地高程图层叠加时，绘制组件无法使用
      */
      groundLayerHiddenToggle.add()
      sketch.when(() => {
        groundLayerHiddenToggle.remove()
      })
      /*enf of fix: LocalElevationLayer */

      emit('load', { sketch, view })
    })

    return {
      eventsBindProps,
      eventsOnEmits,
      sketchNode,
      ready,
    }
  },
})
</script>
<template>
  <div ref="sketchNode">
    <template v-if="ready">
      <Events
        v-bind="eventsBindProps"
        v-on="eventsOnEmits"
      ></Events>
      <slot></slot>
    </template>
  </div>
</template>