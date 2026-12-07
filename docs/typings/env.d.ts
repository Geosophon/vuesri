/// <reference types="vite/client" />

/**
 * demo 用到但仓库里不保存的外部服务配置
 * 见 docs/.env.example；本地放 docs/.env.local，CI 走仓库 Secrets
 */
interface ImportMetaEnv {
  readonly VITE_DEMO_ARCGIS_APIKEY?: string
  readonly VITE_DEMO_TDT_TK?: string
  readonly VITE_DEMO_TDT_SERVER_TK?: string
  readonly VITE_DEMO_MAPTILER_KEY?: string
  readonly VITE_DEMO_TILE_TOKEN?: string

  readonly VITE_DEMO_GEOSERVER?: string
  readonly VITE_DEMO_GEOSERVER_ALT?: string
  readonly VITE_DEMO_GEOSERVER_PUB?: string
  readonly VITE_DEMO_GEOWEBCACHE?: string
  readonly VITE_DEMO_GWC_PROXY?: string
  readonly VITE_DEMO_ARCGIS_SERVER?: string
  readonly VITE_DEMO_ARCGIS_SERVER_ALT?: string
  readonly VITE_DEMO_ARCGIS_SERVER_PUB?: string
  readonly VITE_DEMO_ARCGIS_SERVER_PUB2?: string
  readonly VITE_DEMO_IMAGERY_SERVER?: string
  readonly VITE_DEMO_MEDIA_SERVER?: string
  readonly VITE_DEMO_ISERVER?: string
  readonly VITE_DEMO_SUPERMAP_ISERVER?: string
  readonly VITE_DEMO_ZZ_MAP_SERVER?: string
  readonly VITE_DEMO_ZZ_SERVER?: string
  readonly VITE_DEMO_ZGIS?: string
  readonly VITE_DEMO_SSTD?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
