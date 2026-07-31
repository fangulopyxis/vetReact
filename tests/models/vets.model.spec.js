import {
  createVet,
  validateVet,
  isVet,
  vetFields,
  vetSpecializations,
} from '../../src/features/vets/model'

const validVetData = {
  firstName: 'Jennifer',
  lastName: 'Anderson',
  email: 'j.anderson@vetlab.com',
  phone: '+1 (555) 111-2222',
  licenseNumber: 'VET-LIC-001',
  specialization: 'general',
}

describe('Vet model', () => {
  describe('createVet', () => {
    it('creates a vet with defaults when given empty data', () => {
      const vet = createVet()
      expect(vet.id).toEqual(expect.any(String))
      expect(vet.firstName).toBe('')
      expect(vet.lastName).toBe('')
      expect(vet.email).toBe('')
      expect(vet.phone).toBe('')
      expect(vet.licenseNumber).toBe('')
      expect(vet.specialization).toBe('general')
      expect(vet.isActive).toBe(true)
      expect(vet.createdAt).toEqual(expect.any(String))
      expect(vet.updatedAt).toEqual(expect.any(String))
    })

    it('creates a vet with provided values', () => {
      const vet = createVet({ ...validVetData, id: 'vet-1' })
      expect(vet.id).toBe('vet-1')
      expect(vet.firstName).toBe('Jennifer')
      expect(vet.lastName).toBe('Anderson')
      expect(vet.email).toBe('j.anderson@vetlab.com')
      expect(vet.licenseNumber).toBe('VET-LIC-001')
      expect(vet.specialization).toBe('general')
      expect(vet.isActive).toBe(true)
    })
  })

  describe('validateVet', () => {
    it('validates a complete valid vet', () => {
      const result = validateVet(validVetData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validateVet(null).valid).toBe(false)
      expect(validateVet(undefined).valid).toBe(false)
    })

    it('requires firstName and lastName', () => {
      expect(validateVet({ ...validVetData, firstName: '' }).valid).toBe(false)
      expect(validateVet({ ...validVetData, lastName: '' }).valid).toBe(false)
    })

    it('requires licenseNumber', () => {
      const result = validateVet({ ...validVetData, licenseNumber: '' })
      expect(result.valid).toBe(false)
    })

    it('rejects invalid email', () => {
      const result = validateVet({ ...validVetData, email: 'not-an-email' })
      expect(result.valid).toBe(false)
    })

    it('rejects an unknown specialization', () => {
      const result = validateVet({ ...validVetData, specialization: 'unknown' })
      expect(result.valid).toBe(false)
    })
  })

  describe('isVet', () => {
    it('returns true for a valid vet', () => {
      expect(isVet(createVet(validVetData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isVet(null)).toBe(false)
    })

    it('returns false when licenseNumber is missing', () => {
      const vet = createVet(validVetData)
      delete vet.licenseNumber
      expect(isVet(vet)).toBe(false)
    })
  })

  describe('specializations', () => {
    it('includes general as a default option', () => {
      expect(vetSpecializations).toContain('general')
    })

    it('includes surgery and dentistry', () => {
      expect(vetSpecializations).toContain('surgery')
      expect(vetSpecializations).toContain('dentistry')
    })

    it('exposes all expected fields', () => {
      expect(vetFields).toContain('id')
      expect(vetFields).toContain('licenseNumber')
      expect(vetFields).toContain('specialization')
      expect(vetFields).toContain('isActive')
    })
  })
})
