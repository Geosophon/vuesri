import { fullExtent } from '@vuesri-core/shared/config/tile-info/4490'
export const geoserverStaticParams = {
  REQUEST: 'GetTile',
  SERVICE: 'WMTS',
  VERSION: '1.0.0',
  FORMAT: 'application/vnd.mapbox-vector-tile',
} as const

export const createGeoserverParams = (props: {
  layerId: string
  tileMatrixSetId: string
}) => ({
  ...geoserverStaticParams,

  TILEROW: '{y}',
  TILECOL: '{x}',

  LAYER: props.layerId,
  TILEMATRIXSET: props.tileMatrixSetId,
  TILEMATRIX: `{z}`,
})

export const createVectorTileJson = (props: {
  url: string
  layerId: string
  tileMatrixSetId: string
}, tileInfo: __esri.TileInfo) => {
  return {
    'currentVersion': 10.81,
    // 'name': 'World_Basemap_v2',
    'capabilities': 'TilesOnly',
    // 'type': 'indexedVector',
    'tiles': [
      props.url + '?' + Object
        .entries(
          createGeoserverParams({
            layerId: props.layerId,
            tileMatrixSetId: props.tileMatrixSetId,
          }),
        )
        .map(([key, value]) => `${key}=${value}`)
        .join('&'),
    ],
    // 'exportTilesAllowed': true,
    'initialExtent': {
      ...fullExtent,
      'spatialReference': {
        'wkid': 4326,
      },
    },

    fullExtent: {
      ...fullExtent,
      'spatialReference': {
        'wkid': 4326,
      },
    },
    'minScale': 0,
    'maxScale': 0,
    'tileInfo': tileInfo,
    'maxzoom': 22,
    'minLOD': 0,
    'maxLOD': 16,
    // 'resourceInfo': {
    //   'styleVersion': 8,
    //   'tileCompression': 'gzip',
    //   'cacheInfo': {
    //     'storageInfo': {
    //       'packetSize': 128,
    //       'storageFormat': 'compactV2',
    //     },
    //   },
    // },
    // 'maxExportTilesCount': 10000,
  }
}