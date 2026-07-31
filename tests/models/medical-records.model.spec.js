import {
  createMedicalRecord,
  validateMedicalRecord,
  isMedicalRecord,
  medicalRecordFields,
} from '../../src/features/medical-records/model'

const validRecordData = {
  petId: 'pet-1',
  vetId: 'vet-1',
  appointmentId: 'appt-1',
  date: '2026-08-04',
  description: 'Rabies vaccination administered.',
  diagnosis: 'Healthy - due for vaccination',
  treatment: 'Subcutaneous injection of rabies vaccine.',
  medications: ['Rabies vaccine'],
  notes: 'Tolerated well.',
}

describe('MedicalRecord model', () => {
  describe('createMedicalRecord', () => {
    it('creates a record with defaults when given empty data', () => {
      const record = createMedicalRecord()
      expect(record.id).toEqual(expect.any(String))
      expect(record.petId).toBe('')
      expect(record.vetId).toBe('')
      expect(record.appointmentId).toBe('')
      expect(record.date).toEqual(expect.any(String))
      expect(record.description).toBe('')
      expect(record.diagnosis).toBe('')
      expect(record.treatment).toBe('')
      expect(record.medications).toEqual([])
      expect(record.notes).toBe('')
      expect(record.attachments).toEqual([])
      expect(record.createdAt).toEqual(expect.any(String))
      expect(record.updatedAt).toEqual(expect.any(String))
    })

    it('creates a record with provided values', () => {
      const record = createMedicalRecord({ ...validRecordData, id: 'record-1' })
      expect(record.id).toBe('record-1')
      expect(record.petId).toBe('pet-1')
      expect(record.vetId).toBe('vet-1')
      expect(record.appointmentId).toBe('appt-1')
      expect(record.date).toBe('2026-08-04')
      expect(record.description).toBe('Rabies vaccination administered.')
      expect(record.medications).toEqual(['Rabies vaccine'])
    })
  })

  describe('validateMedicalRecord', () => {
    it('validates a complete valid record', () => {
      const result = validateMedicalRecord(validRecordData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validateMedicalRecord(null).valid).toBe(false)
      expect(validateMedicalRecord(undefined).valid).toBe(false)
    })

    it('requires petId', () => {
      const { petId, ...rest } = validRecordData
      const result = validateMedicalRecord(rest)
      expect(result.valid).toBe(false)
    })

    it('requires description', () => {
      const { description, ...rest } = validRecordData
      const result = validateMedicalRecord(rest)
      expect(result.valid).toBe(false)
    })

    it('requires date', () => {
      const { date, ...rest } = validRecordData
      const result = validateMedicalRecord(rest)
      expect(result.valid).toBe(false)
    })

    it('rejects an invalid date', () => {
      const result = validateMedicalRecord({
        ...validRecordData,
        date: 'not-a-date',
      })
      expect(result.valid).toBe(false)
    })

    it('rejects non-array medications via isMedicalRecord', () => {
      const record = createMedicalRecord(validRecordData)
      record.medications = 'some-medication'
      expect(isMedicalRecord(record)).toBe(false)
      expect(medicalRecordFields).toContain('medications')
    })
  })

  describe('isMedicalRecord', () => {
    it('returns true for a valid record', () => {
      expect(isMedicalRecord(createMedicalRecord(validRecordData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isMedicalRecord(null)).toBe(false)
    })

    it('returns false when medications is not an array', () => {
      const record = createMedicalRecord(validRecordData)
      record.medications = 'some-medication'
      expect(isMedicalRecord(record)).toBe(false)
    })
  })

  describe('medicalRecordFields', () => {
    it('includes all expected fields', () => {
      expect(medicalRecordFields).toContain('id')
      expect(medicalRecordFields).toContain('petId')
      expect(medicalRecordFields).toContain('appointmentId')
      expect(medicalRecordFields).toContain('medications')
      expect(medicalRecordFields).toContain('attachments')
    })
  })
})
