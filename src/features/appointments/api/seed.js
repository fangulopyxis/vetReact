import { createAppointment } from '../model'

export const seedAppointments = [
  createAppointment({
    id: 'appt-1',
    petId: 'pet-1',
    vetId: 'vet-1',
    serviceId: 'service-1',
    dateTime: '2026-08-05T09:00:00.000Z',
    status: 'scheduled',
    reason: 'Annual checkup',
    durationMinutes: 30,
  }),
  createAppointment({
    id: 'appt-2',
    petId: 'pet-3',
    vetId: 'vet-2',
    serviceId: 'service-3',
    dateTime: '2026-08-06T11:30:00.000Z',
    status: 'scheduled',
    reason: 'Spay procedure',
    durationMinutes: 120,
  }),
  createAppointment({
    id: 'appt-3',
    petId: 'pet-2',
    vetId: 'vet-1',
    serviceId: 'service-2',
    dateTime: '2026-08-04T14:00:00.000Z',
    status: 'completed',
    reason: 'Rabies vaccination',
    durationMinutes: 15,
  }),
  createAppointment({
    id: 'appt-4',
    petId: 'pet-4',
    vetId: 'vet-1',
    serviceId: 'service-1',
    dateTime: '2026-08-07T10:00:00.000Z',
    status: 'cancelled',
    reason: 'Owner requested reschedule - to be rebooked',
    durationMinutes: 30,
  }),
]

export default seedAppointments
