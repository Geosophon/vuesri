import { Circle, geometryEngine, Graphic, Handles, Point, SimpleMarkerSymbol } from '@vuesri-core/arcgis'
import { useView } from '@vuesri/core'
import { MaybeRef, onBeforeUnmount, shallowRef, unref } from 'vue'
import type geometryPoint from '@arcgis/core/geometry/Point'
import type geometryCircle from '@arcgis/core/geometry/Circle'
import type Polygon from '@arcgis/core/geometry/Polygon'
import type arcgisCoreGraphic from '@arcgis/core/Graphic'
import type SceneView from '@arcgis/core/views/SceneView'
import type MapView from '@arcgis/core/views/MapView'

export const useUpdateCircle = (
  graphic: MaybeRef<arcgisCoreGraphic | undefined>,
  options?: {
    // 圆心控制点
    centerControlPointSymbol?: arcgisCoreGraphic['symbol']
    // 半径控制点
    radiusControlPointSymbol?: arcgisCoreGraphic['symbol']
  },
) => {


  const centerControlPointSymbol = options?.centerControlPointSymbol || new SimpleMarkerSymbol({ // 红色圆心
    color: [255, 0, 0],
    size: 10,
    style: 'circle',
    outline: {
      color: [255, 255, 255],
      width: 2,
    },
  }) 

  const radiusControlPointSymbol = options?.radiusControlPointSymbol || new SimpleMarkerSymbol({ 
    color: [255, 0, 0],
    size: 10,
    style: 'circle',
    outline: {
      color: [255, 255, 255],
      width: 2,
    },
  })


  const view = useView() as MapView | SceneView
  const handles = new Handles()


  const centerControlGraphic = new Graphic({
    symbol: centerControlPointSymbol,
  })

  const radiusControlGraphic = new Graphic({
    symbol: radiusControlPointSymbol,
  })

  const currentDragGraphic = shallowRef<arcgisCoreGraphic>()


  function start () {
    const g = unref(graphic)
    if (!g) {
      // eslint-disable-next-line no-console
      console.error('Graphic is not defined')
      return
    }
    // 1. 高亮边界 Extent 
    // view.graphics.add(highlightExtent)

    // 2.添加中心控制点  
    const geometry = g.geometry as geometryCircle | Polygon
    const center = geometry.centroid
  
    centerControlGraphic.geometry = center
    view.graphics.add(centerControlGraphic)

    // 3.添加半径控制点
    const radiusPoint = geometry.getPoint(
      0, 
      // 1/6 * length
      Math.floor(
        geometry.rings[0].length  / 12, 
      ),
    )
    radiusControlGraphic.geometry = radiusPoint
    view.graphics.add(radiusControlGraphic)

    

    /* disable drag */
    const dragHandler =  view.on('drag', (event) => {
      currentDragGraphic.value && event.stopPropagation()
    })
    handles.add(dragHandler)

    /* 鼠标移动在控制点上设置 cursor  */

    const pmHanlder = view.on('pointer-move', (event) => {

      if (currentDragGraphic.value === centerControlGraphic) {

        const newCenter = view.toMap({ x: event.x, y: event.y })
        centerControlGraphic.geometry = newCenter

         
        g.geometry = new Circle({
          ...g.geometry,
          center: newCenter,
          radius: (g.geometry as geometryCircle).radius,
          radiusUnit: (g.geometry as geometryCircle).radiusUnit,
        })

        // 更新半径控制点
        const radiusPoint = (g.geometry as geometryCircle).getPoint(
          0, 
          Math.floor(
            (g.geometry as geometryCircle).rings[0].length  / 12, 
          ),
        )
        radiusControlGraphic.geometry = radiusPoint

      }

      if (currentDragGraphic.value === radiusControlGraphic) {
        const newRadiusPoint = view.toMap({ x: event.x, y: event.y })
        radiusControlGraphic.geometry = newRadiusPoint
        const centerRaw = centerControlGraphic.geometry as geometryPoint

        const d2 = geometryEngine.distance(
          // center
          new Point({
            latitude: centerRaw.latitude,
            longitude: centerRaw.longitude,
            spatialReference: view.spatialReference,
          }),
          new Point({
            longitude: newRadiusPoint!.longitude,
            latitude: newRadiusPoint!.latitude,
            spatialReference: view.spatialReference,
          }),
          'meters',
        )
        // 更新圆

        g.geometry = new Circle({
          ...g.geometry,
          center: centerRaw,
          radius: d2,
          radiusUnit: 'meters',
        })

        



      }
    })
    handles.add(pmHanlder)


    /* pointer-down 圆心控制点 ，激活编辑，更新圆心位置，直到松手 */
    const pdHandler = view.on('pointer-down', (event) => {
      view.hitTest(event).then((response) => {
        if (response.results.length) {
          const graphic = response.results[0].graphic
          currentDragGraphic.value = graphic
        } 
      })
    })
    const puHandler = view.on('pointer-up', () => {
      currentDragGraphic.value = undefined
    })
    handles.add(pdHandler)
    handles.add(puHandler)









  }


  function complete () {
    handles.removeAll()
    view.graphics.remove(centerControlGraphic)
    view.graphics.remove(radiusControlGraphic)
  }

  onBeforeUnmount(complete)



  return {
    start,
    complete,
    
  }


}