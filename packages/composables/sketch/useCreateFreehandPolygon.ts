import { geometryEngine, Graphic, Handles, Polygon, SimpleFillSymbol } from '@vuesri-core/arcgis'
import { useView } from '@vuesri-core/composables'
import { useViewCursorToggle } from '@vuesri-core/composables/style'
import { MaybeRef, onBeforeUnmount, ref, unref } from 'vue'
import type geometryPolygon from '@arcgis/core/geometry/Polygon'
import type { PointerMoveEvent, PointerDownEvent } from '@arcgis/core/views/input/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'
import type arcgisCoreGraphic from '@arcgis/core/Graphic'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'

export function useCreateFreehandPolygon (
  layer: MaybeRef<GraphicsLayer | undefined>,
  options: {
    
    // 预览
    previewSymbol?: arcgisCoreGraphic['symbol']
    // 确认
    symbol?: arcgisCoreGraphic['symbol']

  } = {},
) {

  const  previewSymbol = options.previewSymbol || new SimpleFillSymbol({ // 红色虚线、透明填充用于绘制时预览
    color: [255, 0, 0, 0],
    style: 'solid',
    outline: {
      color: [255, 0, 0],
      width: 3,
      style: 'dash',
    },
  })

  const symbol = options.symbol


  const previewGraphic = new Graphic({
    symbol: previewSymbol,

  })


  const view = useView() as MapView | SceneView
  const { viewCursorAdd, viewCursorRemove } = useViewCursorToggle('crosshair')
  const handles = new Handles()



  /**
   * 开始绘制
   */

  const isDrawing = ref(false)
  function start () {
    if (!unref(layer)) {
      // eslint-disable-next-line no-console
      console.error('layerRef is not defined')
      return
    }

    /* 1.修改鼠标样式为十字 */
    viewCursorAdd()

    /* 2.点击落下起始点 */
    const pointerDown = view.on('pointer-down', handlePointerDown)
    handles.add(pointerDown)

    /* 3.鼠标按住不动，不断落点 */
    const pointerMove =  view.on('pointer-move', handlePointerMove)
    handles.add(pointerMove)

    /* 4.鼠标松开，结束绘制 */
    const pointerUp = view.on('pointer-up', handlePointerUp)
    handles.add(pointerUp)


    /* 绘制时屏蔽 drag */
    const dragHandler = view.on('drag', (event) => {
      isDrawing.value && event.stopPropagation()
    })
    handles.add(dragHandler)


  }




  function handlePointerDown (event: PointerDownEvent) {
    isDrawing.value = true

    if (!view.graphics.includes(previewGraphic)) {
      const { x, y } = event
      const point = view.toMap({ x, y })
      if (!point) {
        return
      }

      const polygon = new Polygon({
        spatialReference: view.spatialReference,
        rings: [[
          [point.x, point.y, point.z as never],
          [point.x, point.y, point.z as never],
          [point.x, point.y, point.z as never],
        ]],
      })

      previewGraphic.geometry = polygon

      view.graphics.add(previewGraphic)

    }
    
  }

  function handlePointerMove (event: PointerMoveEvent) {
    if (!isDrawing.value) return
    const polygon = previewGraphic.geometry as geometryPolygon
    const { x, y } = event
    const point = view.toMap({ x, y })

    polygon.insertPoint(
      0, 
      polygon.rings[0].length, 
      point!,
    )

    previewGraphic.geometry = polygon.clone()

 



  }

  function handlePointerUp () {
    complete()
  }


  function complete () {
    // 1. close drawing
    isDrawing.value = false

    // 2. 复原鼠标样式
    viewCursorRemove()

    // 3. 移除所有事件
    handles.removeAll()

    // 4. 记录当前绘制的图形
    if (!view.graphics.includes(previewGraphic)) {
      return
    }
    const g = new Graphic({
      geometry: geometryEngine.generalize(
        previewGraphic.geometry!,
        0.0001,
      ),
      symbol: symbol,
    })
    // 5. 添加到图层
    unref(layer)?.add(g)

    // 6. 移除预览图形
    view.graphics.remove(previewGraphic)


  }

  onBeforeUnmount(complete)



  return  {
    start,
    complete,
  }
  

}

