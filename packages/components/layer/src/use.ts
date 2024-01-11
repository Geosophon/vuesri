import { watchEffect } from 'vue'
import { Map as EsriMap } from '@vuesri-core/arcgis'
import { sCursor, sIndex, sIndexTopping } from '@vuesri-core/shared/symbol'
import { useSetVisible } from '@vuesri-core/composables/attrs'
import { onUnmounted, watch } from 'vue'

export function useAddLayer (map: __esri.Map|__esri.Collection<__esri.Layer>,
   layer: __esri.Layer, props: {
    index?: number
    orphan?: boolean
    indexTopping?: boolean
}): void
export function useAddLayer (map: __esri.Collection<__esri.Sublayer>, layer: __esri.Sublayer, props: {
  index?: number
  orphan?: boolean
  indexTopping?: boolean
}): void
export function useAddLayer (map, layer, props) {
  const getLayers = ():__esri.Layer[] => {
    return map instanceof EsriMap ? map.layers : map 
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
    map.remove(layer)
  })


  
}

export function useSetLayerOptions (
  layer:
    __esri.WebTileLayer
  | __esri.FeatureLayer
  | __esri.MapImageLayer
  | __esri.GraphicsLayer
  | __esri.GeoJSONLayer
  | __esri.VectorTileLayer
  | __esri.TileLayer
  | __esri.MaskingLayer
  | __esri.Sublayer
  | __esri.SceneLayer
  | __esri.ImageryLayer
  | __esri.MediaLayer
  | __esri.WMTSLayer
  | __esri.BuildingSceneLayer
  | __esri.WMSLayer
  | __esri.WFSLayer
  ,
  props: {
  visible: boolean
  maxScale: number
  minScale: number
  title: string
  cursor: string
  opacity: number
}) {
  useSetVisible(layer, props)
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
    layer.opacity = props.opacity
  })

}



// reoderLayers

function genOderLayers (layers: __esri.Layer[]) {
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
  record: Record<number, __esri.Layer> = {}
  add (layer: __esri.Layer, instert?: number) {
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