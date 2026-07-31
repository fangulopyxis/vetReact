import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'

/**
 * @typedef {object} Appointment
 * @property {string} id
 * @property {string} petId
 * @property {string} vetId
 * @property {string} serviceId
 * @property {string} dateTime
 * @property {'scheduled'|'completed'|'cancelled'|'no-show'|'rescheduled'} status
 * @property {string} reason
 * @property {string} notes
 * @property {number} durationMinutes
 * @property {string} createdAt
 * @property {string} updatedAt
 */

const APPOINTMENT_STATUS = [
  'scheduled',
  'completed',
  'cancelled',
  'no-show',
  'rescheduled',
]

const appointmentValidator = createValidator({
  petId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  vetId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  serviceId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  dateTime: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  status: {
    rules: [
      {
        type: 'pattern',
        params: /^(scheduled|completed|cancelled|no-show|rescheduled)$/,
        message:
          'must be one of: scheduled, completed, cancelled, no-show, rescheduled',
      },
    ],
  },
})

/**
 * Creates a normalized Appointment entity.
 * @param {Partial<Appointment>} data
 * @returns {Appointment}
 */
export const createAppointment = (data = {}) => {
  const now = new Date().toISOString()
  return {
    id: data.id || generateId('appointment'),
    petId: data.petId || '',
    vetId: data.vetId || '',
    serviceId: data.serviceId || '',
    dateTime: data.dateTime || '',
    status: data.status || 'scheduled',
    reason: data.reason || '',
    notes: data.notes || '',
    durationMinutes:
      data.durationMinutes !== undefined ? data.durationMinutes : 0,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  }
}

/**
 * Validates appointment data.
 * @param {Partial<Appointment>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateAppointment = (data) => {
  if (!data) return { valid: false, errors: ['appointment data is required'] }

  const errors = []
  const result = appointmentValidator(data)
  errors.push(...result.errors)

  if (data.status && !APPOINTMENT_STATUS.includes(data.status)) {
    errors.push(`status must be one of: ${APPOINTMENT_STATUS.join(', ')}`)
  }
  if (data.dateTime && isNaN(new Date(data.dateTime).getTime())) {
    errors.push('dateTime must be a valid date')
  }
  return { valid: errors.length === 0, errors }
}

export const isAppointment = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.petId === 'string' &&
  typeof value.serviceId === 'string' &&
  typeof value.dateTime === 'string' &&
  typeof value.status === 'string'

export const appointmentStatuses = APPOINTMENT_STATUS
export const appointmentFields = [
  'id',
  'petId',
  'vetId',
  'serviceId',
  'dateTime',
  'status',
  'reason',
  'notes',
  'durationMinutes',
  'createdAt',
  'updatedAt',
]

export default {
  createAppointment,
  validateAppointment,
  isAppointment,
  appointmentFields,
  appointmentStatuses,
}
