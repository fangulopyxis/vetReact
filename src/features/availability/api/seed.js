import { createAvailability } from '../model'

export const seedAvailability = [
  createAvailability({
    id: 'avail-1',
    vetId: 'vet-1',
    date: '2026-08-04',
    startTime: '09:00',
    endTime: '09:30',
    available: true,
  }),
  createAvailability({
    id: 'avail-2',
    vetId: 'vet-1',
    date: '2026-08-04',
    startTime: '09:30',
    endTime: '10:00',
    available: false,
  }),
  createAvailability({
    id: 'avail-3',
    vetId: 'vet-1',
    date: '2026-08-04',
    startTime: '10:00',
    endTime: '10:30',
    available: true,
  }),
  createAvailability({
    id: 'avail-4',
    vetId: 'vet-1',
    date: '2026-08-05',
    startTime: '09:00',
    endTime: '09:30',
    available: false,
  }),
  createAvailability({
    id: 'avail-5',
    vetId: 'vet-1',
    date: '2026-08-05',
    startTime: '09:30',
    endTime: '10:00',
    available: true,
  }),
  createAvailability({
    id: 'avail-6',
    vetId: 'vet-2',
    date: '2026-08-04',
    startTime: '10:00',
    endTime: '10:30',
    available: true,
  }),
  createAvailability({
    id: 'avail-7',
    vetId: 'vet-2',
    date: '2026-08-04',
    startTime: '10:30',
    endTime: '11:00',
    available: true,
  }),
  createAvailability({
    id: 'avail-8',
    vetId: 'vet-2',
    date: '2026-08-05',
    startTime: '14:00',
    endTime: '14:30',
    available: true,
  }),
  createAvailability({
    id: 'avail-9',
    vetId: 'vet-2',
    date: '2026-08-05',
    startTime: '14:30',
    endTime: '15:00',
    available: false,
  }),
]

export default seedAvailability
