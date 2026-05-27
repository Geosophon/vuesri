import { Circle, Graphic, Handles, SimpleFillSymbol, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import { useView } from '@vuesri-core/composables'
import { useViewCursorToggle } from '@vuesri-core/composables/style'
import { MaybeRef, onBeforeUnmount, unref } from 'vue'
import { ControlPointType } from './const'
import type Point from '@arcgis/core/geometry/Point'
import type { PointerMoveEvent, ClickEvent } from '@arcgis/core/views/input/types'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'
import type arcgisCoreGraphic from '@arcgis/core/Graphic'
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'

export const useCreateCircle = (
  layer: MaybeRef<GraphicsLayer | undefined>,
  options?: {
    // 浮动的点
    floatingPointSymbol?: arcgisCoreGraphic['symbol']
    // 圆心控制点
    centerControlPointSymbol?: arcgisCoreGraphic['symbol']

    // 预览圆形
    previewSymbol?: arcgisCoreGraphic['symbol']
    // 圆形
    symbol?: arcgisCoreGraphic['symbol']


  },
) => {

  const floatingPointSymbol = options?.floatingPointSymbol || new SimpleMarkerSymbol({
    color: [255, 0, 0],
    size: 8,
    outline: {
      color: [255, 255, 255],
      width: 1,
    },
  })

  const centerControlPointSymbol = options?.centerControlPointSymbol || new SimpleMarkerSymbol({
    color: [255, 0, 0],
    size: 8,
    outline: {
      color: [255, 255, 255],
      width: 1,
    },
  })

  const previewSymbol = options?.previewSymbol || new SimpleFillSymbol({ // 黑色虚线、黑色透明 0.5 用于预览
    color: [0, 0, 0, 0.5],
    style: 'solid',
    outline: {
      color: [0, 0, 0],
      width: 1,
      style: 'dash',
    },
  })



  const view = useView() as MapView | SceneView
  const { viewCursorAdd, viewCursorRemove } = useViewCursorToggle('crosshair')

  const handles = new Handles()

  const floatingGraphic = new Graphic({
    symbol: floatingPointSymbol,
  })

  const centerControlGraphic = new Graphic({
    symbol: centerControlPointSymbol,
    attributes: {
      type: ControlPointType.CENTER,
    },
  })


  const previewGraphic = new Graphic({
    symbol: previewSymbol,
  })


  

  function start () {
    if (!unref(layer)) {
      // eslint-disable-next-line no-console
      console.error('layerRef is not defined')
      return
    }
    /* 1.修改鼠标样式为十字 */
    viewCursorAdd()

    /* 2.跟随鼠标移动的点 */
    const pointerMove = view.on('pointer-move', pointerMoveHandler)
    handles.add(pointerMove)

    /* 3.点击落点创建圆心与半径点 */
    const click = view.on('click', clickHandler)
    handles.add(click)



    /* 4.双击结束 */
    const dblClick = view.on('double-click', (e) => {
      e.stopPropagation()
      complete()
    })
    handles.add(dblClick)

 
  }

  function clickHandler (event: ClickEvent) {

    // 若无圆心则创建圆心
    if (!view.graphics.includes(centerControlGraphic)) { 
      const { x, y } = event
      const point = view.toMap({ x, y })
      centerControlGraphic.geometry = point
      view.graphics.add(centerControlGraphic)
      view.graphics.add(previewGraphic)
    } 

  }

  function pointerMoveHandler (
    event: PointerMoveEvent,
  ) {
    const { x, y } = event
    floatingGraphic.geometry = view.toMap({ x, y })
    view.graphics.add(floatingGraphic)

    if (view.graphics.includes(previewGraphic)) {
      const center = centerControlGraphic.geometry as Point
      const radius = center.distance(floatingGraphic.geometry as Point)

      previewGraphic.geometry = new Circle({
        center: centerControlGraphic.geometry,
        radius,
      })
    }
  }

  /**
   * 完成
   */
  function complete () {
    /* 1.修改鼠标样式为默认 */
    viewCursorRemove()
    /* 2.移除所有事件 */
    handles.removeAll()
        
    /* 3.移除浮动的点 */
    view.graphics.remove(floatingGraphic)
    /* 4.移除圆心 */
    view.graphics.remove(centerControlGraphic)

    /* 5.在图层中创建圆形 */

    if (!view.graphics.includes(previewGraphic)) {
      return
    }

    const g = new Graphic({
      geometry: previewGraphic.geometry,
      symbol: options?.symbol,
    })

    unref(layer)?.add(g)



    /* 6.移除预览圆形 */
    view.graphics.remove(previewGraphic)



    return g


  }

  onBeforeUnmount(complete)


  return  {
    start,
    complete,
  }

}

