import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} MedicalRecordAttachment
 * @property {string} id
 * @property {string} url
 * @property {string} name
 */

/**
 * @typedef {object} MedicalRecord
 * @property {string} id
 * @property {string} petId
 * @property {string} vetId
 * @property {string} appointmentId
 * @property {string} date
 * @property {string} description
 * @property {string} diagnosis
 * @property {string} treatment
 * @property {string[]} medications
 * @property {MedicalRecordAttachment[]} attachments
 * @property {string} notes
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const recordValidator = createValidator({
  petId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  description: {
    required: true,
    rules: [
      { type: 'minLength', params: 1, message: 'must be at least 1 character' },
    ],
  },
  date: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
})

/**
 * Creates a normalized MedicalRecord entity.
 * @param {Partial<MedicalRecord>} data
 * @returns {MedicalRecord}
 */
export const createMedicalRecord = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('record'),
    petId: data.petId || '',
    vetId: data.vetId || '',
    appointmentId: data.appointmentId || '',
    date: data.date || now.split('T')[0],
    description: data.description || '',
    diagnosis: data.diagnosis || '',
    treatment: data.treatment || '',
    medications: data.medications || [],
    notes: data.notes || '',
    attachments: data.attachments || [],
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates medical record data.
 * @param {Partial<MedicalRecord>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateMedicalRecord = (data) => {
  if (!data) return { valid: false, errors: ['record data is required'] }

  const errors = []
  const result = recordValidator(data)
  errors.push(...result.errors)

  if (data.date && isNaN(new Date(data.date).getTime())) {
    errors.push('date must be a valid date')
  }
  return { valid: errors.length === 0, errors }
}

export const isMedicalRecord = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.petId === 'string' &&
  typeof value.date === 'string' &&
  typeof value.description === 'string' &&
  Array.isArray(value.medications)

export const medicalRecordFields = [
  'id',
  'petId',
  'vetId',
  'appointmentId',
  'date',
  'description',
  'diagnosis',
  'treatment',
  'medications',
  'notes',
  'attachments',
  'createdAt',
  'updatedAt',
]

export default {
  createMedicalRecord,
  validateMedicalRecord,
  isMedicalRecord,
  medicalRecordFields,
}
