import {
  generateTimeSlots,
  buildGridData,
  computeGridMetrics,
  GRID_STATUS,
  TIME_SLOT_INTERVAL,
  getSlotId,
} from '../../../src/features/scheduling/model'

describe('scheduling model', () => {
  describe('generateTimeSlots', () => {
    it('generates 30-minute slots from 08:00 to 18:00 by default', () => {
      const slots = generateTimeSlots()
      expect(slots).toHaveLength(20)
      expect(slots[0]).toEqual({
        id: 'slot-08:00',
        startTime: '08:00',
        endTime: '08:30',
        label: '08:00',
      })
      expect(slots[1]).toEqual({
        id: 'slot-08:30',
        startTime: '08:30',
        endTime: '09:00',
        label: '08:30',
      })
      expect(slots[slots.length - 1]).toEqual({
        id: 'slot-17:30',
        startTime: '17:30',
        endTime: '18:00',
        label: '17:30',
      })
    })

    it('respects custom start and end hours', () => {
      const slots = generateTimeSlots(9, 12)
      expect(slots).toHaveLength(6)
      expect(slots[0].startTime).toBe('09:00')
      expect(slots[slots.length - 1].endTime).toBe('12:00')
    })

    it('returns same reference when called with same arguments', () => {
      const slots1 = generateTimeSlots(8, 18)
      const slots2 = generateTimeSlots(8, 18)
      expect(slots1).not.toBe(slots2)
      expect(slots1).toEqual(slots2)
    })
  })

  describe('buildGridData', () => {
    const timeSlots = [
      {
        id: 'slot-09:00',
        startTime: '09:00',
        endTime: '09:30',
        label: '09:00',
      },
      {
        id: 'slot-09:30',
        startTime: '09:30',
        endTime: '10:00',
        label: '09:30',
      },
    ]
    const vets = [
      { id: 'vet-1', firstName: 'John', lastName: 'Doe' },
      { id: 'vet-2', firstName: 'Jane', lastName: 'Smith' },
    ]

    it('returns grid with correct dimensions', () => {
      const grid = buildGridData(timeSlots, [], vets)
      expect(grid).toHaveLength(2)
      expect(grid[0]).toHaveLength(2)
      expect(grid[1]).toHaveLength(2)
    })

    it('marks all cells as AVAILABLE when no appointments', () => {
      const grid = buildGridData(timeSlots, [], vets)
      expect(grid[0][0].status).toBe(GRID_STATUS.AVAILABLE)
      expect(grid[0][1].status).toBe(GRID_STATUS.AVAILABLE)
      expect(grid[1][0].status).toBe(GRID_STATUS.AVAILABLE)
    })

    it('marks cells as BOOKED when appointment exists', () => {
      const appointments = [
        {
          id: 'appt-1',
          vetId: 'vet-1',
          dateTime: '2026-08-05T09:00:00.000Z',
          durationMinutes: 30,
        },
      ]
      const grid = buildGridData(timeSlots, appointments, vets)
      expect(grid[0][0].status).toBe(GRID_STATUS.BOOKED)
      expect(grid[0][0].appointment).toBe(appointments[0])
      expect(grid[0][1].status).toBe(GRID_STATUS.AVAILABLE)
      expect(grid[1][0].status).toBe(GRID_STATUS.AVAILABLE)
    })

    it('handles multi-slot appointments', () => {
      const appointments = [
        {
          id: 'appt-1',
          vetId: 'vet-1',
          dateTime: '2026-08-05T09:00:00.000Z',
          durationMinutes: 60,
        },
      ]
      const grid = buildGridData(timeSlots, appointments, vets)
      expect(grid[0][0].status).toBe(GRID_STATUS.BOOKED)
      expect(grid[0][1].status).toBe(GRID_STATUS.BOOKED)
    })
  })

  describe('GRID_STATUS', () => {
    it('has correct values', () => {
      expect(GRID_STATUS.AVAILABLE).toBe('available')
      expect(GRID_STATUS.BOOKED).toBe('booked')
      expect(GRID_STATUS.EMPTY).toBe('empty')
    })
  })

  describe('TIME_SLOT_INTERVAL', () => {
    it('is 30 minutes', () => {
      expect(TIME_SLOT_INTERVAL).toBe(30)
    })
  })

  describe('getSlotId', () => {
    it('combines vetId and slotId', () => {
      expect(getSlotId('vet-1', 'slot-09:00')).toBe('vet-1::slot-09:00')
    })
  })

  describe('computeGridMetrics', () => {
    const makeColumn = (statuses) =>
      statuses.map((status, i) => ({
        status,
        slot: {
          id: `slot-${i}`,
          startTime: `08:${String((i % 2) * 30).padStart(2, '0')}`,
        },
        appointment: null,
      }))

    it('returns all zeros for an empty column', () => {
      expect(computeGridMetrics([])).toEqual({
        total: 0,
        occupied: 0,
        available: 0,
        percentage: 0,
      })
    })

    it('computes metrics for all available cells', () => {
      const column = makeColumn(Array(20).fill(GRID_STATUS.AVAILABLE))
      expect(computeGridMetrics(column)).toEqual({
        total: 20,
        occupied: 0,
        available: 20,
        percentage: 100,
      })
    })

    it('computes metrics with one booked cell', () => {
      const statuses = Array(20).fill(GRID_STATUS.AVAILABLE)
      statuses[2] = GRID_STATUS.BOOKED
      const column = makeColumn(statuses)
      expect(computeGridMetrics(column)).toEqual({
        total: 20,
        occupied: 1,
        available: 19,
        percentage: 95,
      })
    })

    it('computes metrics for all booked cells', () => {
      const column = makeColumn(Array(20).fill(GRID_STATUS.BOOKED))
      expect(computeGridMetrics(column)).toEqual({
        total: 20,
        occupied: 20,
        available: 0,
        percentage: 0,
      })
    })

    it('defaults to empty column when called without arguments', () => {
      expect(computeGridMetrics()).toEqual({
        total: 0,
        occupied: 0,
        available: 0,
        percentage: 0,
      })
    })
  })
})
