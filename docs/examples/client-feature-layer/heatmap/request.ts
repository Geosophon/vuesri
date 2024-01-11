import { RestFetch } from '@vunk/core/shared/utils-fetch'
const restFetch = new RestFetch({
  baseURL: '/data',
})

export const getTestData = () => {
  return restFetch.request({
    method: 'GET',
    url: `/point1.json`,
  }).then((res:typeof import('../../../public/data/point1.json')) => {
    return res[0]
  })
}
