import { OwnersApi } from '../../features/owners'
import { PetsApi } from '../../features/pets'
import { VetsApi } from '../../features/vets'
import { ServicesApi } from '../../features/services'
import { AppointmentsApi } from '../../features/appointments'
import { MedicalRecordsApi } from '../../features/medical-records'
import { AvailabilityApi } from '../../features/availability'
import ApiClient from './client'

export const seedAll = (custom = {}) => {
  if (custom.owners) ApiClient.setMockStore({ owners: custom.owners })
  else OwnersApi.seed()
  if (custom.pets) ApiClient.setMockStore({ pets: custom.pets })
  else PetsApi.seed()
  if (custom.vets) ApiClient.setMockStore({ vets: custom.vets })
  else VetsApi.seed()
  if (custom.services) ApiClient.setMockStore({ services: custom.services })
  else ServicesApi.seed()
  if (custom.appointments)
    ApiClient.setMockStore({ appointments: custom.appointments })
  else AppointmentsApi.seed()
  if (custom.medicalRecords)
    ApiClient.setMockStore({ medicalRecords: custom.medicalRecords })
  else MedicalRecordsApi.seed()
  if (custom.availability)
    ApiClient.setMockStore({ availability: custom.availability })
  else AvailabilityApi.seed()
  return ApiClient.getMockStore()
}

export default seedAll
