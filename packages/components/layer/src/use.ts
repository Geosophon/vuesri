import { watchEffect , onUnmounted, watch } from 'vue'
import { Map as EsriMap } from '@vuesri-core/arcgis'
import { sCursor, sIndex, sIndexTopping, sMitter } from '@vuesri-core/shared/symbol'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { createMitterToggleHandler } from '@vuesri-core/shared/mitter'
import { isWithinScale } from '@vuesri-core/shared'
import type Layer from '@arcgis/core/layers/Layer'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'
import type WFSLayer from '@arcgis/core/layers/WFSLayer'
import type WMSLayer from '@arcgis/core/layers/WMSLayer'
import type BuildingSceneLayer from '@arcgis/core/layers/BuildingSceneLayer'
import type WMTSLayer from '@arcgis/core/layers/WMTSLayer'
import type MediaLayer from '@arcgis/core/layers/MediaLayer'
import type ImageryLayer from '@arcgis/core/layers/ImageryLayer'
import type SceneLayer from '@arcgis/core/layers/SceneLayer'
import type Sublayer from '@arcgis/core/layers/support/Sublayer'
import type TileLayer from '@arcgis/core/layers/TileLayer'
import type VectorTileLayer from '@arcgis/core/layers/VectorTileLayer'
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
import type MapImageLayer from '@arcgis/core/layers/MapImageLayer'
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer'
import type WebTileLayer from '@arcgis/core/layers/WebTileLayer'
import type Collection from '@arcgis/core/core/Collection'
import type arcgisCoreMap from '@arcgis/core/Map'

export function useAddLayer (map: 
    arcgisCoreMap
  | Collection<Layer>,
   layer: Layer, props: {
    index?: number
    orphan?: boolean
    indexTopping?: boolean
    keepAlive?: boolean
}): void
export function useAddLayer (map: Collection<Sublayer>, layer: Sublayer, props: {
  index?: number
  orphan?: boolean
  indexTopping?: boolean
  keepAlive?: boolean
}): void
export function useAddLayer (map, layer, props) {
  const getLayers = ():Layer[] => {
    return map instanceof EsriMap 
      ? map.layers as unknown as Layer[] 
      : map 
  }
  if (props.orphan) return // 如果当前组件被标记为孤儿，则不添加该节点
  layer[sIndex] = props.index // 记录期望顺序
  layer[sIndexTopping] = props.indexTopping // 图层是否置顶

  map.add(layer)

  const reorder = () => {
    const layers = getLayers()
    const oderedLayers = genOderLayers(layers)
    oderedLayers.forEach((item, i) => {
      setTimeout(() => { // 宏任务
        map.reorder(item, i)
      })
    })
  }

  layer.when(() => {
    reorder()
  })

  if (typeof props.index === 'number') reorder()

  watch(() => [props.index, props.indexTopping], ([v, isTop]) => {
    if (typeof v === 'number') {
      layer[sIndex] = v // 更新期望顺序
      layer[sIndexTopping] = isTop // 更新是否置顶
      reorder()
    }
  })

  onUnmounted(() => {
    if (props.keepAlive) {
      return
    }
    map.remove(layer)
  })



  
}


export function useSetLayerBasicOptions (
  layer: Layer | Sublayer,
  props: {
    visible: boolean
    title: string
    cursor: string
    opacity?: number
  },
) {
  useSetVisible(layer, props)
  watchEffect(() => {
    layer.title = props.title
  })
  watchEffect(() => {
    layer[sCursor] = props.cursor
  })
  watchEffect(() => {
    if (props.opacity !== undefined) {
      ;(layer as { opacity: number }).opacity = props.opacity as number
    }
  })
}
export function useSetLayerOptions (
  layer:
    WebTileLayer
  | FeatureLayer
  | MapImageLayer
  | GraphicsLayer
  | GeoJSONLayer
  | VectorTileLayer
  | TileLayer
  | VAEsri.MaskingLayer
  | Sublayer
  | SceneLayer
  | ImageryLayer
  | MediaLayer
  | WMTSLayer
  | BuildingSceneLayer
  | WMSLayer
  | WFSLayer
  ,
  props: {
  visible: boolean
  maxScale: number
  minScale: number
  title: string
  cursor: string
  opacity?: number
}) {
  useSetLayerBasicOptions(layer, props)
  watchEffect(() => {
    layer[sCursor] = props.cursor
  })
  watchEffect(() => {
    layer.title = props.title
  })
  watchEffect(() => {
    layer.maxScale = props.maxScale
  })
  watchEffect(() => {
    layer.minScale = props.minScale
  })
  watchEffect(() => {
    if (props.opacity !== undefined) {
      ;(layer as { opacity: number }).opacity = props.opacity as number
    }
  })

}


/**
 * 监听比例尺控制可见性
 * @param view 
 * @param props 
 * @param cb 
 */
export function useScaleVisibleHandler (
  view: MapView | SceneView,
  props: {
    maxScale: number
    minScale: number
  },
  cb: (visible: boolean) => void,
) {

  const mitter = view[sMitter]
  if (!mitter) throw new Error('mitter is not defined')
  const MitterToggleHandler = createMitterToggleHandler(mitter)
  const watchScale = new MitterToggleHandler('watch:scale', ([v]) => {
    const visible = isWithinScale(v, {
      maxScale: props.maxScale,
      minScale: props.minScale,
    })
    cb(visible)
  })
  watchScale.add()
  onUnmounted(() => {
    watchScale.remove()
  })
}


// reoderLayers
function genOderLayers (layers: Layer[]) {
  const oderedLayers = new OderRecord()

  const toppingLayers = new OderRecord()
  layers.forEach(item => {

    const hopeIndex = item[sIndex]
    const indexTopping = item[sIndexTopping] as boolean

    if (indexTopping) {
      toppingLayers.add(item, hopeIndex)
    } else {
      oderedLayers.add(item, hopeIndex)
    }

  })
  return [...oderedLayers.toArray(), ...toppingLayers.toArray()]
}



class OderRecord {
  record: Record<number, Layer> = {}
  add (layer: Layer, instert?: number) {
    if (typeof instert === 'number') {
      let current = this.record[instert] 
      while (current) {
        instert++
        current = this.record[instert]
      }
      this.record[instert] = layer
    } else {
      this.record[this.getMaxIndex() + 1] = layer
    }
  }

  getMaxIndex () {
    const keys = Object.keys(this.record)
    if (!keys.length) return 0
    return Math.max(...keys.map(Number))
  }

  toArray () {
    return Object.values(this.record)
  }

}