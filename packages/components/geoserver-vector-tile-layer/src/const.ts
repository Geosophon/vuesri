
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
  fullExtent: __esri.Extent
}, tileInfo: __esri.TileInfo) => {
  return {
    'currentVersion': 10.81,
    'capabilities': 'TilesOnly',
    'tiles': [
      // props.url + '?' + Object
      //   .entries(
      //     createGeoserverParams({
      //       layerId: props.layerId,
      //       tileMatrixSetId: props.tileMatrixSetId,
      //     }),
      //   )
      //   .map(([key, value]) => `${key}=${value}`)
      //   .join('&'),
      // https://demotiles.maplibre.org/tiles/6/53/23.pbf
      'https://api.maptiler.com/tiles/v3/{z}/{x}/{y}.pbf?key=pSHUA9sSkNny3iqoWG4P',
    ],
    'tileInfo': tileInfo,
    fullExtent: props.fullExtent,

  }
}

