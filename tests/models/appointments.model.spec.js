import {
  createAppointment,
  validateAppointment,
  isAppointment,
  appointmentFields,
  appointmentStatuses,
} from '../../src/features/appointments/model'

const validAppointmentData = {
  petId: 'pet-1',
  vetId: 'vet-1',
  serviceId: 'service-1',
  dateTime: '2026-08-05T09:00:00.000Z',
  status: 'scheduled',
  reason: 'Annual checkup',
  durationMinutes: 30,
}

describe('Appointment model', () => {
  describe('createAppointment', () => {
    it('creates an appointment with defaults when given empty data', () => {
      const appt = createAppointment()
      expect(appt.id).toEqual(expect.any(String))
      expect(appt.petId).toBe('')
      expect(appt.vetId).toBe('')
      expect(appt.serviceId).toBe('')
      expect(appt.status).toBe('scheduled')
      expect(appt.reason).toBe('')
      expect(appt.notes).toBe('')
      expect(appt.durationMinutes).toBe(0)
      expect(appt.createdAt).toEqual(expect.any(String))
      expect(appt.updatedAt).toEqual(expect.any(String))
    })

    it('creates an appointment with provided values', () => {
      const appt = createAppointment({ ...validAppointmentData, id: 'appt-1' })
      expect(appt.id).toBe('appt-1')
      expect(appt.petId).toBe('pet-1')
      expect(appt.vetId).toBe('vet-1')
      expect(appt.serviceId).toBe('service-1')
      expect(appt.dateTime).toBe('2026-08-05T09:00:00.000Z')
      expect(appt.status).toBe('scheduled')
      expect(appt.reason).toBe('Annual checkup')
      expect(appt.durationMinutes).toBe(30)
    })
  })

  describe('validateAppointment', () => {
    it('validates a complete valid appointment', () => {
      const result = validateAppointment(validAppointmentData)
      expect(result.valid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('returns invalid for null/undefined data', () => {
      expect(validateAppointment(null).valid).toBe(false)
      expect(validateAppointment(undefined).valid).toBe(false)
    })

    it('requires petId', () => {
      const { petId, ...rest } = validAppointmentData
      const result = validateAppointment(rest)
      expect(result.valid).toBe(false)
    })

    it('requires serviceId', () => {
      const { serviceId, ...rest } = validAppointmentData
      const result = validateAppointment(rest)
      expect(result.valid).toBe(false)
    })

    it('requires dateTime', () => {
      const { dateTime, ...rest } = validAppointmentData
      const result = validateAppointment(rest)
      expect(result.valid).toBe(false)
    })

    it('rejects an invalid dateTime', () => {
      const result = validateAppointment({
        ...validAppointmentData,
        dateTime: 'not-a-date',
      })
      expect(result.valid).toBe(false)
      expect(result.errors.some((e) => e.includes('dateTime'))).toBe(true)
    })

    it('rejects an unknown status', () => {
      const result = validateAppointment({
        ...validAppointmentData,
        status: 'pending',
      })
      expect(result.valid).toBe(false)
    })

    it('rejects when vetId is empty', () => {
      const result = validateAppointment({ ...validAppointmentData, vetId: '' })
      expect(result.valid).toBe(false)
    })
  })

  describe('isAppointment', () => {
    it('returns true for a valid appointment', () => {
      expect(isAppointment(createAppointment(validAppointmentData))).toBe(true)
    })

    it('returns false for null', () => {
      expect(isAppointment(null)).toBe(false)
    })

    it('returns false when dateTime is missing', () => {
      const appt = createAppointment(validAppointmentData)
      delete appt.dateTime
      expect(isAppointment(appt)).toBe(false)
    })
  })

  describe('statuses', () => {
    it('includes scheduled, completed, cancelled, no-show, and rescheduled', () => {
      expect(appointmentStatuses).toEqual([
        'scheduled',
        'completed',
        'cancelled',
        'no-show',
        'rescheduled',
      ])
    })

    it('exposes all expected fields', () => {
      expect(appointmentFields).toContain('id')
      expect(appointmentFields).toContain('petId')
      expect(appointmentFields).toContain('vetId')
      expect(appointmentFields).toContain('serviceId')
      expect(appointmentFields).toContain('status')
      expect(appointmentFields).toContain('dateTime')
    })
  })
})
