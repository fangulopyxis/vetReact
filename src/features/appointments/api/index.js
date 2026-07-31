import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedAppointments from './seed'

const resource = ApiEndpoints.appointments

const AppointmentsApi = {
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
  byDate(date) {
    return ApiClient.get(resource.byDate, { query: { date } })
  },
  byPet(petId) {
    return ApiClient.get(resource.byPet, { query: { petId } })
  },
  byVet(vetId) {
    return ApiClient.get(resource.byVet, { query: { vetId } })
  },
  seed() {
    ApiClient.setMockStore({
      appointments: JSON.parse(JSON.stringify(seedAppointments)),
    })
    return seedAppointments
  },
}

export default AppointmentsApi
