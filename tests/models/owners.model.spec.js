import {
  createOwner,
  validateOwner,
  isOwner,
  ownerFields,
} from '../../src/features/owners/model'

const validOwnerData = {
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah@example.com',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Maple Street',
    city: 'Springfield',
    state: 'IL',
    zip: '62704',
  },
}

describe('Owner model', () => {
  describe('createOwner', () => {
    it('creates an owner with default values when given empty data', () => {
      const owner = createOwner()
      expect(owner.id).toEqual(expect.any(String))
      expect(owner.isActive).toBe(true)
      expect(owner.firstName).toBe('')
      expect(owner.lastName).toBe('')
      expect(owner.email).toBe('')
      expect(owner.phone).toBe('')
      expect(owner.address).toEqual({
        street: '',
        city: '',
        state: '',
        zip: '',
      })
      expect(owner.createdAt).toEqual(expect.any(String))
      expect(owner.updatedAt).toEqual(expect.any(String))
    })

    it('creates an owner with provided values', () => {
      const owner = createOwner({ ...validOwnerData, id: 'owner-1' })
      expect(owner.id).toBe('owner-1')
      expect(owner.firstName).toBe('Sarah')
      expect(owner.lastName).toBe('Johnson')
      expect(owner.email).toBe('sarah@example.com')
      expect(owner.phone).toBe('+1 (555) 123-4567')
      expect(owner.address.street).toBe('123 Maple Street')
      expect(owner.address.city).toBe('Springfield')
      expect(owner.address.state).toBe('IL')
      expect(owner.address.zip).toBe('62704')
    })

    it('preserves provided isActive and timestamps', () => {
      const owner = createOwner({
        ...validOwnerData,
        isActive: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-02T00:00:00.000Z',
      })
      expect(owner.isActive).toBe(false)
      expect(owner.createdAt).toBe('2026-01-01T00:00:00.000Z')
      expect(owner.updatedAt).toBe('2026-01-02T00:00:00.000Z')
    })

    it('merges partial address with defaults', () => {
      const owner = createOwner({
        ...validOwnerData,
        address: { city: 'Chicago' },
      })
      expect(owner.address.city).toBe('Chicago')
      expect(owner.address.street).toBe('')
      expect(owner.address.state).toBe('')
      expect(owner.address.zip).toBe('')
    })

    it('generates a unique id for each call', () => {
      const a = createOwner(validOwnerData)
      const b = createOwner(validOwnerData)
      expect(a.id).not.toBe(b.id)
    })
  })

  describe('validateOwner', () => {
    it('validates a complete valid owner', () => {
      const result = validateOwner(validOwnerData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validateOwner(null).valid).toBe(false)
      expect(validateOwner(undefined).valid).toBe(false)
    })

    it('requires firstName', () => {
      const { firstName, ...rest } = validOwnerData
      const result = validateOwner(rest)
      expect(result.valid).toBe(false)
      expect(result.errors.some((e) => e.includes('firstName'))).toBe(true)
    })

    it('validates email format', () => {
      const result = validateOwner({ ...validOwnerData, email: 'not-an-email' })
      expect(result.valid).toBe(false)
      expect(result.errors.some((e) => e.includes('email'))).toBe(true)
    })

    it('rejects empty email even with valid format elsewhere', () => {
      const result = validateOwner({ ...validOwnerData, email: '' })
      expect(result.valid).toBe(false)
    })

    it('rejects invalid phone format', () => {
      const result = validateOwner({ ...validOwnerData, phone: 'abc' })
      expect(result.valid).toBe(false)
    })

    it('requires address', () => {
      const result = validateOwner({ ...validOwnerData, address: undefined })
      expect(result.valid).toBe(false)
      expect(result.errors.some((e) => e.includes('address'))).toBe(true)
    })
  })

  describe('isOwner', () => {
    it('returns true for a valid owner shape', () => {
      expect(isOwner(createOwner(validOwnerData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isOwner(null)).toBe(false)
    })

    it('returns false for plain object missing fields', () => {
      expect(isOwner({ id: '1' })).toBe(false)
    })

    it('returns false when isActive is not a boolean', () => {
      const owner = createOwner(validOwnerData)
      delete owner.isActive
      expect(isOwner(owner)).toBe(false)
    })
  })

  describe('ownerFields', () => {
    it('includes all expected fields', () => {
      const expected = [
        'id',
        'firstName',
        'lastName',
        'email',
        'phone',
        'address',
        'isActive',
        'createdAt',
        'updatedAt',
      ]
      expect(ownerFields).toEqual(expected)
    })
  })
})
