import { esriConfig } from '@vuesri-core/arcgis'

export function onBeforeRenderClient () {
  // ArcGIS API key 走环境变量，不写进源码（本地 docs/.env.local，CI 走仓库 Secrets）
  const apiKey = import.meta.env.VITE_DEMO_ARCGIS_APIKEY
  if (apiKey) {
    esriConfig.apiKey = apiKey
  }
}
