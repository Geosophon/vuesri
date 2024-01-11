import { App } from 'vue'
import { VaTdtBasemap as VaSkyBasemap, __VaTdtBasemap as __VaSkyBasemap } from '@vuesri-core/components/tdt-basemap'

VaSkyBasemap.install = (app: App): void => {
  app.component(VaSkyBasemap.name, VaSkyBasemap)
}
export {
  VaSkyBasemap,
  __VaSkyBasemap,
}
export default VaSkyBasemap
