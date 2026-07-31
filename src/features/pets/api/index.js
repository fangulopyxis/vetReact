import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedPets from './seed'

const resource = ApiEndpoints.pets

const PetsApi = {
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
    ApiClient.setMockStore({ pets: JSON.parse(JSON.stringify(seedPets)) })
    return seedPets
  },
}

export default PetsApi
