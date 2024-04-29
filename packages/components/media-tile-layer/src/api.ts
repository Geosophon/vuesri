import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { RequestBody } from './types'
import { NormalObject, RestFetchRequestOptions } from '@vunk/core'

const restFetch = new RestFetch({
  baseURL: '',
})

export const fetchMediaTile = async (
  url: string,
  body: RequestBody,
  customParameters: NormalObject = {},
  options: Partial<RestFetchRequestOptions> = {},
) => {
  return restFetch.request({
    method: 'GET',
    url: url,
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
  })
}