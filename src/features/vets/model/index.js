import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} Vet
 * @property {string} id
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} phone
 * @property {string} licenseNumber
 * @property {string} specialization
 * @property {boolean} isActive
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const VET_SPECIALIZATIONS = [
  'general',
  'surgery',
  'dentistry',
  'dermatology',
  'cardiology',
  'neurology',
  'ophthalmology',
  'emergency',
  'nutrition',
  'behavior',
]

const vetValidator = createValidator({
  firstName: {
    required: true,
    rules: [
      { type: 'minLength', params: 1, message: 'must be at least 1 character' },
    ],
  },
  lastName: {
    required: true,
    rules: [
      { type: 'minLength', params: 1, message: 'must be at least 1 character' },
    ],
  },
  email: {
    required: true,
    rules: [{ type: 'email', message: 'must be a valid email address' }],
  },
  phone: {
    required: true,
    rules: [
      {
        type: 'pattern',
        params: /^\+?\d[\d\s().-]{6,20}$/,
        message: 'must be a valid phone number',
      },
    ],
  },
  licenseNumber: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
})

/**
 * Creates a normalized Vet entity.
 * @param {Partial<Vet>} data
 * @returns {Vet}
 */
export const createVet = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('vet'),
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    phone: data.phone || '',
    licenseNumber: data.licenseNumber || '',
    specialization: data.specialization || 'general',
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates vet data.
 * @param {Partial<Vet>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateVet = (data) => {
  if (!data) return { valid: false, errors: ['vet data is required'] }

  const errors = []
  const result = vetValidator(data)
  errors.push(...result.errors)

  if (
    data.specialization &&
    !VET_SPECIALIZATIONS.includes(data.specialization)
  ) {
    errors.push(
      `specialization must be one of: ${VET_SPECIALIZATIONS.join(', ')}`,
    )
  }
  return { valid: errors.length === 0, errors }
}

export const isVet = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.firstName === 'string' &&
  typeof value.lastName === 'string' &&
  typeof value.email === 'string' &&
  typeof value.licenseNumber === 'string' &&
  typeof value.isActive === 'boolean'

export const vetSpecializations = VET_SPECIALIZATIONS
export const vetFields = [
  'id',
  'firstName',
  'lastName',
  'email',
  'phone',
  'licenseNumber',
  'specialization',
  'isActive',
  'createdAt',
  'updatedAt',
]

export default { createVet, validateVet, isVet, vetFields, vetSpecializations }
