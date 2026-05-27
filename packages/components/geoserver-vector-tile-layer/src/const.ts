import { fullExtent as fullExtent4490 } from '@vuesri-core/shared/config/tile-info/4490'
import type Extent from '@arcgis/core/geometry/Extent'
import type TileInfo from '@arcgis/core/layers/support/TileInfo'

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

export const createVectorTileJson = (
  props: {
    url: string
    layerId: string
    tileMatrixSetId: string
  }, 
  tileInfo?: TileInfo,  
  fullExtent?: Extent,
  initialExtent?: Extent,
) => {
  const fullExtentDTO = fullExtent ? {
    xmin: fullExtent.xmin,
    ymin: fullExtent.ymin,
    xmax: fullExtent.xmax,
    ymax: fullExtent.ymax,
    spatialReference: fullExtent.spatialReference,
  } : fullExtent4490

  initialExtent = initialExtent || fullExtent
  
  const initialExtentDTO = initialExtent ? {
    xmin: initialExtent.xmin,
    ymin: initialExtent.ymin,
    xmax: initialExtent.xmax,
    ymax: initialExtent.ymax,
    spatialReference: initialExtent.spatialReference,
  } : fullExtent4490

  
  return {
    // 'currentVersion': 10.81,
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
    fullExtent: {
      'spatialReference': {
        'wkid': 4326,
      },
      ...fullExtentDTO,
    },
    initialExtent: {
      'spatialReference': {
        'wkid': 4326,
      },
      ...initialExtentDTO,
    },
    'tileInfo': tileInfo,
  }
}

