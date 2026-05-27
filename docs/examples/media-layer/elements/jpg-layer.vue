<script lang='ts' setup>
import { VaMediaLayer } from '@vuesri-core/components/media-layer'
import { Extent } from '@vuesri-core/arcgis'
import { LocalMediaElementSource, ImageElement, ExtentAndRotationGeoreference } from '@vuesri-core/arcgis/4.24'
import { useSceneView } from '@vuesri-core/composables'
import { VaViewUi } from '@vuesri/core'
import { VkfForm, __VkfForm } from '@vunk/form'
import { reactive } from 'vue'
import { setData } from '@vunk/core'
import type supportLocalMediaElementSource from "@arcgis/core/layers/support/LocalMediaElementSource";

const url = 'https://ows.terrestris.de/osm/service?width=1072&height=1072&bbox=-20037508.342787%2C-20037508.342781033%2C20037508.342781033%2C20037508.342787&srs=EPSG%3A900913&format=image%2Fpng&request=GetMap&service=WMS&styles=&transparent=TRUE&version=1.1.1&layers=OSM-WMS&_ts=1712122845938'

const url2 = import.meta.env.VITE_BASE_URL + '/data/1.jpg'
const url3 = import.meta.env.VITE_BASE_URL + '/images/thanks/zzlogo.png'

const formData = reactive({
  gridRatio: 100,
  url: url2,
})
const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInputNumber',
    label: 'GridRatio',
    prop: 'gridRatio',
  },

  {
    templateType: 'VkfRadio',
    label: 'Url',
    prop: 'url',
    options: [
      {
        label: 'Service1MB',
        value: url,
      },
      {
        label: '2MB',
        value: url2,
      },
      {
        label: '50KB',
        value: url3,
      },
    ],
  }, 

]



const view = useSceneView()

class ElementGrid{
  extent?: Extent
}
class ElementGridGroup {
  gridRatio = 100
  grids: ElementGrid[] = []

  constructor (gridRatio: number = 100) {
    this.gridRatio = gridRatio
    this.createGrid()
  }
  /**
   * 建立网格聚合
   */
  private createGrid () {

    const xCount = Math.round(view.width / this.gridRatio)
    const yCount = Math.round(view.height / this.gridRatio)

    const xw = (view.extent.xmax - view.extent.xmin) / xCount
    const yw = (view.extent.ymax - view.extent.ymin) / yCount

    this.grids = []
    let gsxmin, gsxmax, gsymin, gsymax
    for  (let i = 0; i < xCount; i++) { 
      gsxmin = view.extent.xmin + xw * i
      gsxmax = gsxmin + xw
      for (let j = 0; j < yCount; j++) {
        gsymin = view.extent.ymin + yw * j
        gsymax = gsymin + yw
        const extent = new Extent({
          xmin: gsxmin,
          ymin: gsymin,
          xmax: gsxmax,
          ymax: gsymax,
          spatialReference: view.spatialReference,
        })
        const grid = new ElementGrid()
        grid.extent = extent
        this.grids.push(grid)
      }
  
    }

  }
}


const createElement = (image: string) => new ImageElement({
  image: image,
  // bbox=-20037508.342787%2C-20037508.342781033%2C20037508.342781033%2C20037508.342787
  georeference: new ExtentAndRotationGeoreference({
    
    extent: new Extent({
      xmin: -20037508.342787,
      ymin: -20037508.342781033,
      xmax: 20037508.342781033,
      ymax: 20037508.342787,
      spatialReference: {
        wkid: 3857,
        
      },
    }),
  }),
  
})

const elements = Array.from({ length: 1 }, () => createElement(
  formData.url,
))

const source: supportLocalMediaElementSource = new LocalMediaElementSource({
  elements,
})

const genGrids = () => {
  const gridGroup = new ElementGridGroup(formData.gridRatio)

  source.elements.removeAll()
  
  window.alert(`生成网格${gridGroup.grids.length}`)

  gridGroup.grids.forEach(grid => {
    const element = createElement(
      formData.url,
    )
    element.georeference = new ExtentAndRotationGeoreference({
      extent: grid.extent,
    })
    source.elements.add(element)
  })
}
</script>
<template>
  <VaMediaLayer :source="source"></VaMediaLayer>
  <VaViewUi>
    <div class="bg-white pa-m">
      <VkfForm
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      >
      </VkfForm>
      <ElButton @click="genGrids">
        Grid
      </ElButton>
    </div>
  </VaViewUi>
</template>
<style lang='scss' scoped>
</style>