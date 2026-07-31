import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} Owner
 * @property {string} id
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} phone
 * @property {object} address
 * @property {string} address.street
 * @property {string} address.city
 * @property {string} address.state
 * @property {string} address.zip
 * @property {boolean} isActive
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const ownerValidator = createValidator({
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
})

/**
 * Creates a normalized Owner entity.
 * @param {Partial<Owner>} data
 * @returns {Owner}
 */
export const createOwner = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('owner'),
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    phone: data.phone || '',
    address: {
      street: '',
      city: '',
      state: '',
      zip: '',
      ...(data.address || {}),
    },
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates owner data.
 * @param {Partial<Owner>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateOwner = (data) => {
  if (!data) return { valid: false, errors: ['owner data is required'] }

  const errors = []
  const result = ownerValidator(data)
  errors.push(...result.errors)

  if (!data.address) {
    errors.push('address is required')
  }
  return { valid: errors.length === 0, errors }
}

export const isOwner = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.firstName === 'string' &&
  typeof value.lastName === 'string' &&
  typeof value.email === 'string' &&
  typeof value.isActive === 'boolean'

export const ownerFields = [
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

export default { createOwner, validateOwner, isOwner, ownerFields }
