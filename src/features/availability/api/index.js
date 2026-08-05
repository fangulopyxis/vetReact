import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedAvailability from './seed'

const resource = ApiEndpoints.availability

const AvailabilityApi = {
  list(query) {
    return ApiClient.get(resource.list, { query })
  },
  get(id) {
    return ApiClient.get(resource.get, { params: { id } })
  },
  byVet(vetId) {
    return ApiClient.get(resource.byVet, { query: { vetId } })
  },
  byDate(date) {
    return ApiClient.get(resource.byDate, { query: { date } })
  },
  byVetAndDate(vetId, date) {
    return ApiClient.get(resource.byVetAndDate, { query: { vetId, date } })
  },
  seed() {
    ApiClient.setMockStore({
      availability: JSON.parse(JSON.stringify(seedAvailability)),
    })
    return seedAvailability
  },
}

export default AvailabilityApi
