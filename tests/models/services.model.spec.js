import {
  createService,
  validateService,
  isService,
  serviceFields,
} from '../../src/features/services/model'

const validServiceData = {
  name: 'General Consultation',
  description: 'Routine exam.',
  durationMinutes: 30,
  price: 55.0,
}

describe('Service model', () => {
  describe('createService', () => {
    it('creates a service with defaults when given empty data', () => {
      const service = createService()
      expect(service.id).toEqual(expect.any(String))
      expect(service.name).toBe('')
      expect(service.description).toBe('')
      expect(service.durationMinutes).toBe(0)
      expect(service.price).toBe(0)
      expect(service.isActive).toBe(true)
      expect(service.createdAt).toEqual(expect.any(String))
    })

    it('creates a service with provided values', () => {
      const service = createService({ ...validServiceData, id: 'service-1' })
      expect(service.id).toBe('service-1')
      expect(service.name).toBe('General Consultation')
      expect(service.description).toBe('Routine exam.')
      expect(service.durationMinutes).toBe(30)
      expect(service.price).toBe(55)
      expect(service.isActive).toBe(true)
    })
  })

  describe('validateService', () => {
    it('validates a complete valid service', () => {
      const result = validateService(validServiceData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validateService(null).valid).toBe(false)
      expect(validateService(undefined).valid).toBe(false)
    })

    it('requires name', () => {
      const result = validateService({ ...validServiceData, name: '' })
      expect(result.valid).toBe(false)
    })

    it('rejects zero or negative durationMinutes', () => {
      expect(
        validateService({ ...validServiceData, durationMinutes: 0 }).valid,
      ).toBe(false)
      expect(
        validateService({ ...validServiceData, durationMinutes: -10 }).valid,
      ).toBe(false)
    })

    it('rejects duration above max', () => {
      const result = validateService({
        ...validServiceData,
        durationMinutes: 500,
      })
      expect(result.valid).toBe(false)
    })

    it('rejects negative price', () => {
      const result = validateService({ ...validServiceData, price: -10 })
      expect(result.valid).toBe(false)
    })
  })

  describe('isService', () => {
    it('returns true for a valid service', () => {
      expect(isService(createService(validServiceData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isService(null)).toBe(false)
    })

    it('returns false when durationMinutes is not a number', () => {
      const service = createService(validServiceData)
      service.durationMinutes = 'thirty'
      expect(isService(service)).toBe(false)
    })
  })

  describe('serviceFields', () => {
    it('includes all expected fields', () => {
      expect(serviceFields).toContain('id')
      expect(serviceFields).toContain('name')
      expect(serviceFields).toContain('durationMinutes')
      expect(serviceFields).toContain('price')
      expect(serviceFields).toContain('isActive')
    })
  })
})
