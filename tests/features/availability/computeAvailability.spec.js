import { computeAvailability } from '../../../src/features/availability/model'

describe('computeAvailability', () => {
  const makeSlot = (overrides = {}) => ({
    id: overrides.id || 'avail-1',
    vetId: overrides.vetId || 'vet-1',
    date: overrides.date || '2026-08-04',
    startTime: overrides.startTime || '09:00',
    endTime: overrides.endTime || '09:30',
    available: overrides.available !== undefined ? overrides.available : true,
  })

  const makeAppt = (overrides = {}) => ({
    id: overrides.id || 'appt-1',
    petId: overrides.petId || 'pet-1',
    vetId: overrides.vetId || 'vet-1',
    serviceId: overrides.serviceId || 'service-1',
    dateTime: overrides.dateTime || '2026-08-04T09:00:00.000Z',
    status: overrides.status || 'scheduled',
    durationMinutes: overrides.durationMinutes || 30,
  })

  it('returns zeros when slots array is empty', () => {
    const result = computeAvailability({
      vetId: 'vet-1',
      slots: [],
      appointments: [],
    })
    expect(result).toEqual({
      total: 0,
      occupied: 0,
      available: 0,
      percentage: 0,
      slots: [],
    })
  })

  it('counts all slots as available when no appointments exist', () => {
    const slots = [
      makeSlot(),
      makeSlot({ id: 'avail-2', startTime: '09:30', endTime: '10:00' }),
    ]
    const result = computeAvailability({
      vetId: 'vet-1',
      slots,
      appointments: [],
    })
    expect(result.total).toBe(2)
    expect(result.available).toBe(2)
    expect(result.occupied).toBe(0)
    expect(result.percentage).toBe(100)
  })

  it('marks slot occupied when baseline available is false', () => {
    const slots = [makeSlot({ available: false })]
    const result = computeAvailability({
      vetId: 'vet-1',
      slots,
      appointments: [],
    })
    expect(result.total).toBe(1)
    expect(result.occupied).toBe(1)
    expect(result.available).toBe(0)
    expect(result.percentage).toBe(0)
  })

  it('marks slot occupied when active appointment overlaps', () => {
    const slots = [makeSlot({ startTime: '09:00', endTime: '09:30' })]
    const appointments = [
      makeAppt({ dateTime: '2026-08-04T09:00:00.000Z', durationMinutes: 30 }),
    ]
    const result = computeAvailability({ vetId: 'vet-1', slots, appointments })
    expect(result.occupied).toBe(1)
    expect(result.available).toBe(0)
    expect(result.percentage).toBe(0)
  })

  it('marks multiple slots occupied by a long appointment', () => {
    const slots = [
      makeSlot({ id: 'a1', startTime: '09:00', endTime: '09:30' }),
      makeSlot({ id: 'a2', startTime: '09:30', endTime: '10:00' }),
    ]
    const appointments = [
      makeAppt({ dateTime: '2026-08-04T09:00:00.000Z', durationMinutes: 60 }),
    ]
    const result = computeAvailability({ vetId: 'vet-1', slots, appointments })
    expect(result.occupied).toBe(2)
    expect(result.available).toBe(0)
  })

  it('ignores cancelled appointments', () => {
    const slots = [makeSlot({ startTime: '09:00', endTime: '09:30' })]
    const appointments = [
      makeAppt({
        dateTime: '2026-08-04T09:00:00.000Z',
        durationMinutes: 30,
        status: 'cancelled',
      }),
    ]
    const result = computeAvailability({ vetId: 'vet-1', slots, appointments })
    expect(result.occupied).toBe(0)
    expect(result.available).toBe(1)
    expect(result.percentage).toBe(100)
  })

  it('ignores appointments for other veterinarians', () => {
    const slots = [makeSlot({ startTime: '09:00', endTime: '09:30' })]
    const appointments = [
      makeAppt({
        vetId: 'vet-2',
        dateTime: '2026-08-04T09:00:00.000Z',
        durationMinutes: 30,
      }),
    ]
    const result = computeAvailability({ vetId: 'vet-1', slots, appointments })
    expect(result.occupied).toBe(0)
    expect(result.available).toBe(1)
  })

  it('computes percentage correctly', () => {
    const slots = [
      makeSlot({ id: 'a1', startTime: '09:00', endTime: '09:30' }),
      makeSlot({ id: 'a2', startTime: '09:30', endTime: '10:00' }),
      makeSlot({
        id: 'a3',
        startTime: '10:00',
        endTime: '10:30',
        available: false,
      }),
    ]
    const result = computeAvailability({
      vetId: 'vet-1',
      slots,
      appointments: [],
    })
    expect(result.total).toBe(3)
    expect(result.occupied).toBe(1)
    expect(result.available).toBe(2)
    expect(result.percentage).toBe(67)
  })

  it('returns percentage 0 when total is 0', () => {
    const result = computeAvailability({
      vetId: 'vet-1',
      slots: [],
      appointments: [],
    })
    expect(result.percentage).toBe(0)
  })

  it('does not let completed appointments block slots', () => {
    const slots = [makeSlot({ startTime: '09:00', endTime: '09:30' })]
    const appointments = [
      makeAppt({
        dateTime: '2026-08-04T09:00:00.000Z',
        durationMinutes: 30,
        status: 'completed',
      }),
    ]
    const result = computeAvailability({ vetId: 'vet-1', slots, appointments })
    expect(result.occupied).toBe(1)
    expect(result.available).toBe(0)
  })

  it('returns derived slots with recomputed available flag', () => {
    const slots = [makeSlot({ available: false })]
    const result = computeAvailability({
      vetId: 'vet-1',
      slots,
      appointments: [],
    })
    expect(result.slots[0].available).toBe(false)
    expect(result.slots[0].id).toBe('avail-1')
  })
})
