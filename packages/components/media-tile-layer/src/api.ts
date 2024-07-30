import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { RequestCapabilitiesParams, RequestCapabilitiesResponse, RequestTileParams, RequestTileResponse } from './types'
import { NormalObject, RestFetchRequestOptions } from '@vunk/core'

const restFetch = new RestFetch({
  baseURL: '',
})

export const fetchMediaTile = async (
  url: string,
  body: RequestTileParams,
  customParameters: NormalObject = {},
  options: Partial<RestFetchRequestOptions> = {},
) => {
  return restFetch.request({
    baseURL: url,
    method: 'GET',
    url: '/elements',
    params: {
      SRS: 'EPSG:' + body.BBOX.spatialReference.wkid,
      ...body,
      BBOX: [
        body.BBOX.xmin,
        body.BBOX.ymin,
        body.BBOX.xmax,
        body.BBOX.ymax,
      ].join(','),
      ...customParameters,
    },
    ...options,
  }).then((res:RequestTileResponse) => {
    res.elements.forEach((element) => {
      element.id = body.LAYER + '_' + element.id
    })

    return res

  }) 
}


export const fetchCapabilities = async (
  url: string,
  params: RequestCapabilitiesParams,
  customParameters: NormalObject = {},
  options: Partial<RestFetchRequestOptions> = {},
) => {
  return restFetch.request({
    baseURL: url,
    method: 'GET',
    url: '',
    params: {
      ...params,
      ...customParameters,
    },
    ...options,
  }) as Promise<RequestCapabilitiesResponse>
}