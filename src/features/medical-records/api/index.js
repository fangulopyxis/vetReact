import ApiClient from '../../../shared/api/client'
import { ApiEndpoints } from '../../../shared/api/contract'
import seedMedicalRecords from './seed'

const resource = ApiEndpoints.medicalRecords

const MedicalRecordsApi = {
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
  byPet(petId) {
    return ApiClient.get(resource.byPet, { query: { petId } })
  },
  seed() {
    ApiClient.setMockStore({
      medicalRecords: JSON.parse(JSON.stringify(seedMedicalRecords)),
    })
    return seedMedicalRecords
  },
}

export default MedicalRecordsApi
