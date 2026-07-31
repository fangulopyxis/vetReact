import {
  createPet,
  validatePet,
  isPet,
  petFields,
  petSpeciesOptions,
  petGenderOptions,
} from '../../src/features/pets/model'

const validPetData = {
  name: 'Buddy',
  species: 'dog',
  breed: 'Golden Retriever',
  gender: 'male',
  dateOfBirth: '2020-03-15',
  color: 'Golden',
  weight: 32.5,
  ownerId: 'owner-1',
}

describe('Pet model', () => {
  describe('createPet', () => {
    it('creates a pet with defaults when given empty data', () => {
      const pet = createPet()
      expect(pet.id).toEqual(expect.any(String))
      expect(pet.name).toBe('')
      expect(pet.species).toBe('dog')
      expect(pet.breed).toBe('')
      expect(pet.gender).toBe('unknown')
      expect(pet.color).toBe('')
      expect(pet.weight).toBe(0)
      expect(pet.ownerId).toBe('')
      expect(pet.photoUrl).toBe('')
      expect(pet.isActive).toBe(true)
      expect(pet.createdAt).toEqual(expect.any(String))
      expect(pet.updatedAt).toEqual(expect.any(String))
    })

    it('creates a pet with provided values', () => {
      const pet = createPet({ ...validPetData, id: 'pet-1' })
      expect(pet.id).toBe('pet-1')
      expect(pet.name).toBe('Buddy')
      expect(pet.species).toBe('dog')
      expect(pet.breed).toBe('Golden Retriever')
      expect(pet.gender).toBe('male')
      expect(pet.dateOfBirth).toBe('2020-03-15')
      expect(pet.color).toBe('Golden')
      expect(pet.weight).toBe(32.5)
      expect(pet.ownerId).toBe('owner-1')
    })
  })

  describe('validatePet', () => {
    it('validates a complete valid pet', () => {
      const result = validatePet(validPetData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validatePet(null).valid).toBe(false)
      expect(validatePet(undefined).valid).toBe(false)
    })

    it('requires name', () => {
      const { name, ...rest } = validPetData
      const result = validatePet(rest)
      expect(result.valid).toBe(false)
    })

    it('rejects invalid species', () => {
      const result = validatePet({ ...validPetData, species: 'dragon' })
      expect(result.valid).toBe(false)
      expect(result.errors.some((e) => e.includes('species'))).toBe(true)
    })

    it('rejects invalid gender', () => {
      const result = validatePet({ ...validPetData, gender: 'other' })
      expect(result.valid).toBe(false)
    })

    it('rejects negative weight', () => {
      const result = validatePet({ ...validPetData, weight: -5 })
      expect(result.valid).toBe(false)
    })
  })

  describe('isPet', () => {
    it('returns true for a valid pet', () => {
      expect(isPet(createPet(validPetData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isPet(null)).toBe(false)
    })

    it('returns false when isActive is missing', () => {
      const pet = createPet(validPetData)
      delete pet.isActive
      expect(isPet(pet)).toBe(false)
    })
  })

  describe('options', () => {
    it('exposes the expected species options', () => {
      expect(petSpeciesOptions).toEqual([
        'dog',
        'cat',
        'bird',
        'rabbit',
        'other',
      ])
    })

    it('exposes the expected gender options', () => {
      expect(petGenderOptions).toEqual(['male', 'female', 'unknown'])
    })

    it('includes all expected fields', () => {
      expect(petFields).toContain('id')
      expect(petFields).toContain('name')
      expect(petFields).toContain('ownerId')
      expect(petFields).toContain('species')
      expect(petFields).toContain('gender')
    })
  })
})
