import {
  createOwner,
  validateOwner,
  isOwner,
} from '../../src/features/owners/model'
import { createPet, validatePet, isPet } from '../../src/features/pets/model'
import { createVet, validateVet, isVet } from '../../src/features/vets/model'
import {
  createService,
  validateService,
  isService,
} from '../../src/features/services/model'
import {
  createAppointment,
  validateAppointment,
  isAppointment,
} from '../../src/features/appointments/model'
import {
  createMedicalRecord,
  validateMedicalRecord,
  isMedicalRecord,
} from '../../src/features/medical-records/model'

import seedOwners from '../../src/features/owners/api/seed'
import seedPets from '../../src/features/pets/api/seed'
import seedVets from '../../src/features/vets/api/seed'
import seedServices from '../../src/features/services/api/seed'
import seedAppointments from '../../src/features/appointments/api/seed'
import seedMedicalRecords from '../../src/features/medical-records/api/seed'

const ALL_SEED = [
  ['owners', seedOwners],
  ['pets', seedPets],
  ['vets', seedVets],
  ['services', seedServices],
  ['appointments', seedAppointments],
  ['medicalRecords', seedMedicalRecords],
]

describe('Cross-model consistency', () => {
  it.each(ALL_SEED)('%s seed data is a non-empty array', (label, data) => {
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  it.each(ALL_SEED)('%s seed entries are unique by id', (label, data) => {
    const ids = data.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('owner seed data passes validation', () => {
    const failed = seedOwners.filter((o) => !validateOwner(o).valid)
    expect(failed).toEqual([])
  })

  it('pet seed data passes validation and references existing owners', () => {
    const ownerIds = seedOwners.map((o) => o.id)
    const failed = seedPets.filter(
      (p) => !validatePet(p).valid || !ownerIds.includes(p.ownerId),
    )
    expect(failed).toEqual([])
  })

  it('vet seed data passes validation', () => {
    const failed = seedVets.filter((v) => !validateVet(v).valid)
    expect(failed).toEqual([])
  })

  it('service seed data passes validation', () => {
    const failed = seedServices.filter((s) => !validateService(s).valid)
    expect(failed).toEqual([])
  })

  it('appointment seed data passes validation and references existing entities', () => {
    const petIds = seedPets.map((p) => p.id)
    const vetIds = seedVets.map((v) => v.id)
    const serviceIds = seedServices.map((s) => s.id)
    const failed = seedAppointments.filter(
      (a) =>
        !validateAppointment(a).valid ||
        !petIds.includes(a.petId) ||
        !serviceIds.includes(a.serviceId),
    )
    expect(failed).toEqual([])
    // vetId is required; all seed appointments should reference an existing vet
    expect(seedAppointments.every((a) => vetIds.includes(a.vetId))).toBe(true)
  })

  it('medical record seed data passes validation and references existing entities', () => {
    const petIds = seedPets.map((p) => p.id)
    const vetIds = seedVets.map((v) => v.id)
    const apptIds = seedAppointments.map((a) => a.id)
    const failed = seedMedicalRecords.filter(
      (r) =>
        !validateMedicalRecord(r).valid ||
        !petIds.includes(r.petId) ||
        !apptIds.includes(r.appointmentId),
    )
    expect(failed).toEqual([])
    const withVet = seedMedicalRecords.filter((r) => r.vetId)
    expect(withVet.every((r) => vetIds.includes(r.vetId))).toBe(true)
  })
})

describe('Model factories produce valid entities for empty input', () => {
  it('all factories are callable without arguments', () => {
    expect(isOwner(createOwner())).toBe(true)
    expect(isPet(createPet())).toBe(true)
    expect(isVet(createVet())).toBe(true)
    expect(isService(createService())).toBe(true)
    expect(isAppointment(createAppointment())).toBe(true)
    expect(isMedicalRecord(createMedicalRecord())).toBe(true)
  })
})
