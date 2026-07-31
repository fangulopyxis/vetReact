import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} Service
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {number} durationMinutes
 * @property {number} price
 * @property {boolean} isActive
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const serviceValidator = createValidator({
  name: {
    required: true,
    rules: [
      { type: 'minLength', params: 1, message: 'must be at least 1 character' },
    ],
  },
  durationMinutes: {
    rules: [
      {
        type: 'range',
        params: { min: 1, max: 480 },
        message: 'must be between 1 and 480',
      },
    ],
  },
  price: {
    rules: [
      {
        type: 'range',
        params: { min: 0, max: 99999 },
        message: 'must be between 0 and 99999',
      },
    ],
  },
})

/**
 * Creates a normalized Service entity.
 * @param {Partial<Service>} data
 * @returns {Service}
 */
export const createService = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('service'),
    name: data.name || '',
    description: data.description || '',
    durationMinutes:
      data.durationMinutes !== undefined ? data.durationMinutes : 0,
    price: data.price !== undefined ? data.price : 0,
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates service data.
 * @param {Partial<Service>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateService = (data) => {
  if (!data) return { valid: false, errors: ['service data is required'] }

  const errors = []
  const result = serviceValidator(data)
  errors.push(...result.errors)

  if (data.durationMinutes <= 0) {
    errors.push('durationMinutes must be greater than 0')
  }
  return { valid: errors.length === 0, errors }
}

export const isService = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.durationMinutes === 'number' &&
  typeof value.price === 'number' &&
  typeof value.isActive === 'boolean'

export const serviceFields = [
  'id',
  'name',
  'description',
  'durationMinutes',
  'price',
  'isActive',
  'createdAt',
  'updatedAt',
]

export default { createService, validateService, isService, serviceFields }
