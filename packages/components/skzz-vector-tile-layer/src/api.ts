import { esriRequest, Polygon } from '@vuesri-core/arcgis'
import { MvtInfoRaw, MvtInfo } from './types'
import { geojsonToArcGIS } from '@vunk/shared/gis'

export async function rCapabilities (url: string, query: {
  LAYER: string,
  token: string,
}) {
  return esriRequest(url, {
    responseType: 'json',
    query: {
      LAYER: query.LAYER,
      token: query.token,
      SERVICE: 'mvt',
    },
  }).then((res) => {

    const data = res.data as MvtInfoRaw 

    const bbox = JSON.parse(data.bbox)

    const geometry = geojsonToArcGIS(bbox)


    const polygon = new Polygon(geometry)


    ;(data as unknown as MvtInfo).bbox = polygon
    ;(data as unknown as MvtInfo).fullExtent = polygon.extent

    return data as unknown as MvtInfo
  })
}


export function rFeatureInfo (url: string, query: {
  layerName: string,
  token: string,
  longitude: number,
  latitude: number,
}) {
  return esriRequest(url, {
    responseType: 'json',
    headers: {
      'token': query.token,
    },
    query: {
      layerName: query.layerName,
      point: `${query.longitude},${query.latitude}`,
    },
  }).then((res) => {
    return res
  })
}