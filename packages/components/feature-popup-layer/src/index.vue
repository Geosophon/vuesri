<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, nextTick, onUnmounted, shallowReactive, shallowRef, watch } from 'vue'
import { useLayer, useView } from '@vuesri-core/shared/use'
import { VaGeoViewUi } from '@vuesri-core/components/geo-view-ui'
import { sMitter } from '@vuesri-core/shared/symbol'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { VaViewUi } from '@vuesri-core/components/view-ui'
import { throttledWatch } from '@vueuse/core'
import { useModelComputed } from '@vunk/core/composables'
import { isWithinScale } from '@vuesri-core/shared'
import type Extent from '@arcgis/core/geometry/Extent'
import type Graphic from '@arcgis/core/Graphic'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

const sKey = Symbol('key')
export default defineComponent({
  name: 'VaFeaturePopupLayer',
  components: {
    VaGeoViewUi,
    VaViewUi,
  },
  inheritAttrs: false,
  props,
  emits,
  setup (props, { emit }) {
    const view = useView() as MapView | SceneView
    const layer = useLayer() as FeatureLayer | GeoJSONLayer
    const MitterToggleHandler = createMitterToggleHandler(view[sMitter])

    const visible = useModelComputed({
      default: isWithinScale(view.scale, {
        maxScale: props.maxScale,
        minScale: props.minScale,
      }),
      key: 'visible',
    }, props, emit)

    // core
    const features = shallowRef<(Graphic & {uid?: number})[]>([])

    const queryGeometry = shallowReactive({} as Record<'view'| 'current'| 'queried', Extent>)

    const setFeatures = async () => {
      if (!visible.value) return 

      await view.when()
      return layer.queryFeatures({
        returnGeometry: true,
        outFields: ['*'],
        where: '1=1',
        geometry: queryGeometry.current,
        outSpatialReference: view.spatialReference,
        ...props.query,
      }).then((featureSet) => {
        features.value = featureSet.features.map((item) => {
          item[sKey] = item.attributes[layer.objectIdField]
          return item
        })
        queryGeometry.queried = queryGeometry.current
        return featureSet
      })
    }

    /* load */
    setFeatures().then(featureSet => {
      emit('load', {
        featureSet,
        view, 
        layer,
      })
    })
    watch(() => visible.value, (v) => {
      if (v) {
        queryGeometry.current = queryGeometry.view
        setFeatures()
      }
    })
    /* load end */

    /* change */
    watch(() => ({
      geometry: queryGeometry.current,
      ...props.query,
    }), async () => {
 
      await setFeatures().then(featureSet => {
        emit('change', {
          featureSet,
          view, 
          layer,
        })
      })

    })

    throttledWatch(() => queryGeometry.view, async (v) => {
      if (!v) return 
      if (!visible.value) return

      if (
        !queryGeometry.queried
      ) {
        queryGeometry.current = v
        return
      }

      if (queryGeometry.queried.contains(v)) {
        return
      } else {
        queryGeometry.current = queryGeometry.queried.union(v).clone()
      }
    }, {
      throttle: 1000,
    })
    /* changed */
    
    /* watchScale */
    const watchScale = new MitterToggleHandler('watch:scale', ([v]) => {
      visible.value = isWithinScale(v, {
        maxScale: props.maxScale,
        minScale: props.minScale,
      })
    })
    watchScale.add()
    onUnmounted(() => {
      watchScale.remove()
    })
    /* watchScale end*/

    /* watchExtent */
    const watchExtends = new MitterToggleHandler('watch:extent', ([v]) => {
      queryGeometry.view = v
    })

    watch(() => props.queryExtent, () => {
      if (props.queryExtent) {
        watchExtends.add()
      } else {
        watchExtends.remove()
      }
    }, {
      immediate: true,
    })

    onUnmounted(() => {
      watchExtends.remove()
    })
    /* watchExtent end */
    


    if (layer[sMitter]) {
      
      const LayerMitterToggleHandler = createMitterToggleHandler(layer[sMitter])

      /* source change */
      const sourceChage = new LayerMitterToggleHandler('change', async () => {
        features.value = []
        await nextTick()
        await setFeatures()
      })
      sourceChage.add()
      onUnmounted(() => {
        sourceChage.remove()
      })
      /* source change end */

    }

    return {
      visible,
      features,
      layer,
      sKey,
    }
  },
})
</script>
<template>
  <VaViewUi class="feature-popup-layer">
    <VaGeoViewUi
      v-for="(item) of features"
      v-bind="$attrs"
      :key="item[sKey]"
      class="feature-popup-layer__item"
      :visible="visible"
      :geometry="item.geometry"
      :orphan="true"
    >
      <slot 
        :attributes="item?.attributes ?? {}"
        :geometry="item.geometry"
      ></slot>
    </VaGeoViewUi>
  </VaViewUi>
</template>
<style>
.esri-ui .feature-popup-layer.esri-component{
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}
.feature-popup-layer__item{
  position: absolute;
  pointer-events: initial;
}
</style>