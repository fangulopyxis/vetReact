import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedServices from './seed'

const resource = ApiEndpoints.services

const ServicesApi = {
  list(query) {
    return ApiClient.get(resource.list, { query })
  },
  get(id) {
    return ApiClient.get(resource.get, { params: { id } })
  },
  create(data) {
    return ApiClient.post(resource.create, { body: data })
  },
  update(id, data) {
    return ApiClient.put(resource.update, { params: { id }, body: data })
  },
  remove(id) {
    return ApiClient.delete(resource.remove, { params: { id } })
  },
  seed() {
    ApiClient.setMockStore({
      services: JSON.parse(JSON.stringify(seedServices)),
    })
    return seedServices
  },
}

export default ServicesApi
