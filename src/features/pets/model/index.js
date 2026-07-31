import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} Pet
 * @property {string} id
 * @property {string} name
 * @property {'dog'|'cat'|'bird'|'rabbit'|'other'} species
 * @property {string} breed
 * @property {'male'|'female'|'unknown'} gender
 * @property {string} dateOfBirth
 * @property {string} color
 * @property {number} weight
 * @property {string} ownerId
 * @property {string} photoUrl
 * @property {boolean} isActive
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const SPECIES_OPTIONS = ['dog', 'cat', 'bird', 'rabbit', 'other']
const GENDER_OPTIONS = ['male', 'female', 'unknown']

const petValidator = createValidator({
  name: {
    required: true,
    rules: [
      { type: 'minLength', params: 1, message: 'must be at least 1 character' },
    ],
  },
  species: {
    rules: [
      {
        type: 'pattern',
        params: /^(dog|cat|bird|rabbit|other)$/,
        message: 'must be one of: dog, cat, bird, rabbit, other',
      },
    ],
  },
  gender: {
    rules: [
      {
        type: 'pattern',
        params: /^(male|female|unknown)$/,
        message: 'must be male, female, or unknown',
      },
    ],
  },
  ownerId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  weight: {
    rules: [
      {
        type: 'range',
        params: { min: 0, max: 500 },
        message: 'must be between 0 and 500',
      },
    ],
  },
})

/**
 * Creates a normalized Pet entity.
 * @param {Partial<Pet>} data
 * @returns {Pet}
 */
export const createPet = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('pet'),
    name: data.name || '',
    species: data.species || 'dog',
    breed: data.breed || '',
    gender: data.gender || 'unknown',
    dateOfBirth: data.dateOfBirth || '',
    color: data.color || '',
    weight: data.weight !== undefined ? data.weight : 0,
    ownerId: data.ownerId || '',
    photoUrl: data.photoUrl || '',
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates pet data.
 * @param {Partial<Pet>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validatePet = (data) => {
  if (!data) return { valid: false, errors: ['pet data is required'] }

  const errors = []
  const result = petValidator(data)
  errors.push(...result.errors)

  if (data.species && !SPECIES_OPTIONS.includes(data.species)) {
    errors.push(`species must be one of: ${SPECIES_OPTIONS.join(', ')}`)
  }
  if (data.gender && !GENDER_OPTIONS.includes(data.gender)) {
    errors.push(`gender must be one of: ${GENDER_OPTIONS.join(', ')}`)
  }
  return { valid: errors.length === 0, errors }
}

export const isPet = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.ownerId === 'string' &&
  typeof value.isActive === 'boolean'

export const petSpeciesOptions = SPECIES_OPTIONS
export const petGenderOptions = GENDER_OPTIONS
export const petFields = [
  'id',
  'name',
  'species',
  'breed',
  'gender',
  'dateOfBirth',
  'color',
  'weight',
  'ownerId',
  'photoUrl',
  'isActive',
  'createdAt',
  'updatedAt',
]

export default {
  createPet,
  validatePet,
  isPet,
  petFields,
  petSpeciesOptions,
  petGenderOptions,
}
