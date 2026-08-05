import { createValidator } from '../../../shared/lib/validators'
import { generateId } from '../../../shared/lib'
import { isSlotInRange } from '../../scheduling/model'

/**
 * @typedef {object} AvailabilitySlot
 * @property {string} id
 * @property {string} vetId
 * @property {string} date - ISO date string "YYYY-MM-DD"
 * @property {string} startTime - "HH:MM"
 * @property {string} endTime - "HH:MM"
 * @property {boolean} available
 */

const availabilityValidator = createValidator({
  vetId: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  date: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  startTime: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
  endTime: {
    required: true,
    rules: [{ type: 'minLength', params: 1, message: 'is required' }],
  },
})

/**
 * Creates a normalized AvailabilitySlot entity.
 * @param {Partial<AvailabilitySlot>} data
 * @returns {AvailabilitySlot}
 */
export const createAvailability = (data = {}) => ({
  id: data.id || generateId('availability'),
  vetId: data.vetId || '',
  date: data.date || '',
  startTime: data.startTime || '',
  endTime: data.endTime || '',
  available: data.available !== undefined ? data.available : true,
})

/**
 * Validates availability slot data.
 * @param {Partial<AvailabilitySlot>} data
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validateAvailability = (data) => {
  if (!data) return { valid: false, errors: ['availability data is required'] }

  const errors = []
  const result = availabilityValidator(data)
  errors.push(...result.errors)

  if (data.date && isNaN(new Date(data.date).getTime())) {
    errors.push('date must be a valid date')
  }
  if (data.available !== undefined && typeof data.available !== 'boolean') {
    errors.push('available must be a boolean')
  }
  return { valid: errors.length === 0, errors }
}

/**
 * Type guard for AvailabilitySlot.
 * @param {*} value
 * @returns {value is AvailabilitySlot}
 */
export const isAvailability = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.vetId === 'string' &&
  typeof value.date === 'string' &&
  typeof value.startTime === 'string' &&
  typeof value.endTime === 'string' &&
  typeof value.available === 'boolean'

export const availabilityFields = [
  'id',
  'vetId',
  'date',
  'startTime',
  'endTime',
  'available',
]

/**
 * Computes availability summary for a veterinarian on a given date.
 * Occupied = slot pre-blocked (available===false) OR overlapped by an active appointment.
 * Cancelled appointments do not block slots.
 *
 * @param {{ vetId: string, slots: Array<AvailabilitySlot>, appointments: Array<import('../../appointments/model').Appointment> }} params
 * @returns {{ total: number, occupied: number, available: number, percentage: number, slots: Array<AvailabilitySlot & { available: boolean }> }}
 */
export const computeAvailability = ({ vetId, slots, appointments = [] }) => {
  if (!slots.length) {
    return { total: 0, occupied: 0, available: 0, percentage: 0, slots: [] }
  }

  const activeAppointments = appointments.filter(
    (appt) => appt.vetId === vetId && appt.status !== 'cancelled',
  )

  const derived = slots.map((slot) => {
    if (slot.available === false) {
      return { ...slot, available: false }
    }
    const isBooked = activeAppointments.some((appt) =>
      isSlotInRange(slot, appt),
    )
    return { ...slot, available: !isBooked }
  })

  const occupied = derived.filter((s) => !s.available).length
  const total = derived.length
  const available = total - occupied
  const percentage = total === 0 ? 0 : Math.round((available / total) * 100)

  return { total, occupied, available, percentage, slots: derived }
}

export default {
  createAvailability,
  validateAvailability,
  isAvailability,
  availabilityFields,
  computeAvailability,
}
