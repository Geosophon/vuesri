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
    'capabilities': 'TilesOnly',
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
    'tileInfo': tileInfo,

  }
}