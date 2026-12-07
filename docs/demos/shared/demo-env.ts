/**
 * 文档站 demo 的外部服务配置
 *
 * 仓库里不保存任何真实的服务地址、密钥与 token：
 * - 本地 / 内网演示：把 `docs/.env.example` 复制成 `docs/.env.local` 填值（已被 .gitignore 忽略）；
 * - 公开站点（CI）：值来自 GitHub Actions secrets，见 .github/workflows/main.yml。
 *
 * 缺值时端点为空字符串，相关 demo 的请求会落到当前站点域名下并 404，
 * 但页面本身照常渲染 —— 不要把地址和密钥再写回源码。
 *
 * 注意：这里必须逐个写 `import.meta.env.VITE_XXX`，不能先 `const env = import.meta.env`
 * 再取属性 —— vike 会把裸的 `import.meta.env` 替换成 null。
 */

/** 归一化端点：去掉末尾斜杠，未配置时返回空串 */
function endpoint (value: string | undefined): string {
  return typeof value === 'string' ? value.replace(/\/+$/, '') : ''
}

export const demoEnv = {
  /* ---------- 密钥 / token ---------- */
  /** ArcGIS API key（esriConfig.apiKey） */
  arcgisApiKey: import.meta.env.VITE_DEMO_ARCGIS_APIKEY ?? '',
  /** 天地图 tk（浏览器端 tk） */
  tdtTk: import.meta.env.VITE_DEMO_TDT_TK ?? '',
  /** 天地图服务端 tk（打印类 demo 需要用它替换 Web_Map_as_JSON 里的 tk） */
  tdtServerTk: import.meta.env.VITE_DEMO_TDT_SERVER_TK ?? '',
  /** MapTiler key（矢量底图 style / glyphs / tiles） */
  maptilerKey: import.meta.env.VITE_DEMO_MAPTILER_KEY ?? '',
  /** 瓦片服务 token（媒体瓦片 / 矢量瓦片） */
  tileToken: import.meta.env.VITE_DEMO_TILE_TOKEN ?? '',

  /* ---------- 内网 GIS 服务（origin，路径留在 demo 里） ---------- */
  /** GeoServer 主服务（WMTS / WFS / GWC） */
  geoServer: endpoint(import.meta.env.VITE_DEMO_GEOSERVER),
  /** GeoServer 备用实例 */
  geoServerAlt: endpoint(import.meta.env.VITE_DEMO_GEOSERVER_ALT),
  /** GeoServer 公共实例 */
  geoServerPub: endpoint(import.meta.env.VITE_DEMO_GEOSERVER_PUB),
  /** 独立部署的 GeoWebCache */
  geoWebCache: endpoint(import.meta.env.VITE_DEMO_GEOWEBCACHE),
  /** GWC 代理 */
  gwcProxy: endpoint(import.meta.env.VITE_DEMO_GWC_PROXY),
  /** ArcGIS Server（arcgis/rest、server/rest、geoscene/rest） */
  arcgisServer: endpoint(import.meta.env.VITE_DEMO_ARCGIS_SERVER),
  /** ArcGIS Server 备用实例 */
  arcgisServerAlt: endpoint(import.meta.env.VITE_DEMO_ARCGIS_SERVER_ALT),
  /** ArcGIS Server 公网实例（含 server/rest、geoscene/rest） */
  arcgisServerPub: endpoint(import.meta.env.VITE_DEMO_ARCGIS_SERVER_PUB),
  /** ArcGIS Server 公网实例 2 */
  arcgisServerPub2: endpoint(import.meta.env.VITE_DEMO_ARCGIS_SERVER_PUB2),
  /** 影像服务（ImageServer） */
  imageryServer: endpoint(import.meta.env.VITE_DEMO_IMAGERY_SERVER),
  /** 媒体地图服务 */
  mediaServer: endpoint(import.meta.env.VITE_DEMO_MEDIA_SERVER),
  /** SuperMap iServer */
  iserver: endpoint(import.meta.env.VITE_DEMO_ISERVER),
  /** SuperMap iServer 备用实例 */
  supermapIserver: endpoint(import.meta.env.VITE_DEMO_SUPERMAP_ISERVER),
  /** zz-mapServer */
  zzMapServer: endpoint(import.meta.env.VITE_DEMO_ZZ_MAP_SERVER),
  /** zzserver */
  zzServer: endpoint(import.meta.env.VITE_DEMO_ZZ_SERVER),
  /** zgis 矢量瓦片 */
  zgis: endpoint(import.meta.env.VITE_DEMO_ZGIS),
  /** sstd WFS */
  sstd: endpoint(import.meta.env.VITE_DEMO_SSTD),

  /* ---------- 公司自有公网服务（域名本身就是信息，同样不写进源码） ---------- */
  /** zz 平台代理（zz-mapServer / geoserver 反向代理） */
  zjProxy: endpoint(import.meta.env.VITE_DEMO_ZJ_PROXY),
  /** ArcGIS Server（t1 的 14000 端口） */
  zjArcgis: endpoint(import.meta.env.VITE_DEMO_ZJ_ARCGIS),
  /** 影像 / 要素服务（jiegan） */
  jiegan: endpoint(import.meta.env.VITE_DEMO_JIEGAN),
  /** Hosted 要素 / 矢量切片服务（skzz） */
  skzz: endpoint(import.meta.env.VITE_DEMO_SKZZ),
}
