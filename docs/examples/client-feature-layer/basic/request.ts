import { RestFetch } from '@vunk/core/shared/utils-fetch'
const restFetch = new RestFetch({
  baseURL: '/data',
})

export const getTestData = (id = '') => {
  return restFetch.request({
    method: 'GET',
    url: `/cell${id}.json`,
  })
}
