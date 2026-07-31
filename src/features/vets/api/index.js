import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedVets from './seed'

const resource = ApiEndpoints.vets

const VetsApi = {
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
    ApiClient.setMockStore({ vets: JSON.parse(JSON.stringify(seedVets)) })
    return seedVets
  },
}

export default VetsApi
