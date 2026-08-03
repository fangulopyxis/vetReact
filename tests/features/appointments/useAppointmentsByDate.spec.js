import { act, renderHook, waitFor } from '@testing-library/react'
import useAppointmentsByDate from '../../../src/features/appointments/hooks/useAppointmentsByDate'
import ApiClient from '../../../src/shared/api/client'
import { buildSuccessResponse } from '../../../src/shared/api/contract'
import { seedAll } from '../../../src/shared/api/seedData'

const createDeferred = () => {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

const buildMockResponse = (data, status = 200) => {
  const payload = data === null ? null : buildSuccessResponse(data)
  const ok = status >= 200 && status < 300
  return {
    ok,
    status,
    clone: () => ({ ok, status, json: () => Promise.resolve(payload) }),
    json: () => Promise.resolve(payload),
  }
}

describe('useAppointmentsByDate', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    ApiClient.setFetch(null)
    seedAll()
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })

  describe('initial loading', () => {
    it('starts in a loading state and resolves with appointments for the date', async () => {
      const { result } = renderHook(() => useAppointmentsByDate('2026-08-05'))

      expect(result.current.loading).toBe(true)
      expect(result.current.error).toBeNull()
      expect(result.current.appointments).toEqual([])

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.appointments).toHaveLength(1)
      expect(result.current.appointments[0].id).toBe('appt-1')
      expect(result.current.error).toBeNull()
    })

    it('keeps loading true while a request is still in flight', async () => {
      const deferred = createDeferred()
      ApiClient.setFetch(() =>
        deferred.promise.then((data) => buildMockResponse(data)),
      )

      const { result } = renderHook(() => useAppointmentsByDate('2026-08-05'))

      await waitFor(() => {
        expect(result.current.loading).toBe(true)
      })

      act(() => {
        deferred.resolve([
          {
            id: 'a-1',
            petId: 'pet-1',
            vetId: 'vet-1',
            serviceId: 'service-1',
            dateTime: '2026-08-05T09:00:00.000Z',
            status: 'scheduled',
            reason: 'Annual checkup',
          },
        ])
      })

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments).toHaveLength(1)
      expect(result.current.appointments[0].id).toBe('a-1')
    })
  })

  describe('reload on date change', () => {
    it('re-fetches and re-enters loading when the date changes', async () => {
      const { result, rerender } = renderHook(
        ({ date }) => useAppointmentsByDate(date),
        { initialProps: { date: '2026-08-05' } },
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments[0].id).toBe('appt-1')

      rerender({ date: '2026-08-06' })

      // The new request is kicked off, so loading flips back to true synchronously.
      expect(result.current.loading).toBe(true)

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments).toHaveLength(1)
      expect(result.current.appointments[0].id).toBe('appt-2')
      expect(result.current.error).toBeNull()
    })

    it('does not keep stale appointments from the previous date', async () => {
      const { result, rerender } = renderHook(
        ({ date }) => useAppointmentsByDate(date),
        { initialProps: { date: '2026-08-05' } },
      )

      await waitFor(() => {
        expect(result.current.appointments[0].id).toBe('appt-1')
      })

      rerender({ date: '2026-09-01' })

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments).toEqual([])
    })
  })

  describe('cleanup behavior', () => {
    it('aborts an in-flight request on unmount and skips the state update', async () => {
      const deferred = createDeferred()
      ApiClient.setFetch(() =>
        deferred.promise.then((data) => buildMockResponse(data)),
      )

      const { result, unmount } = renderHook(() =>
        useAppointmentsByDate('2026-08-05'),
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(true)
      })

      unmount()

      // Resolve the request after unmount — it must not mutate state.
      act(() => {
        deferred.resolve([
          {
            id: 'late',
            petId: 'pet-1',
            vetId: 'vet-1',
            serviceId: 'service-1',
            dateTime: '2026-08-05T09:00:00.000Z',
            status: 'scheduled',
          },
        ])
      })

      await waitFor(() => {
        // No state update happened, so loading remains stuck at true.
        expect(result.current.loading).toBe(true)
      })
    })
  })

  describe('race condition prevention', () => {
    it('ignores a stale response that resolves after a newer one', async () => {
      const deferredOld = createDeferred()
      const deferredNew = createDeferred()

      ApiClient.setFetch((url) => {
        const match = url.match(/date=([^&]+)/)
        const requestedDate = match ? decodeURIComponent(match[1]) : null
        if (requestedDate === '2026-08-05') {
          return deferredOld.promise.then((data) => buildMockResponse(data))
        }
        if (requestedDate === '2026-08-06') {
          return deferredNew.promise.then((data) => buildMockResponse(data))
        }
        return Promise.resolve(buildMockResponse([]))
      })

      const { result, rerender } = renderHook(
        ({ date }) => useAppointmentsByDate(date),
        { initialProps: { date: '2026-08-05' } },
      )

      expect(result.current.loading).toBe(true)

      // Switch the date before the original request resolves.
      rerender({ date: '2026-08-06' })
      expect(result.current.loading).toBe(true)

      const newerData = [
        {
          id: 'b-current',
          petId: 'pet-1',
          vetId: 'vet-1',
          serviceId: 'service-1',
          dateTime: '2026-08-06T09:00:00.000Z',
          status: 'scheduled',
          reason: 'New checkup',
        },
      ]

      // The newer request resolves first.
      act(() => {
        deferredNew.resolve(newerData)
      })
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments[0].id).toBe('b-current')
      expect(result.current.appointments[0].reason).toBe('New checkup')

      // The stale (older date) response resolves afterwards and must be ignored.
      const staleData = [
        {
          id: 'a-stale',
          petId: 'pet-1',
          vetId: 'vet-1',
          serviceId: 'service-1',
          dateTime: '2026-08-05T09:00:00.000Z',
          status: 'scheduled',
          reason: 'Should not appear',
        },
      ]
      act(() => {
        deferredOld.resolve(staleData)
      })

      // Allow any pending microtasks to flush.
      await new Promise((resolve) => setTimeout(resolve, 0))

      expect(result.current.appointments[0].id).toBe('b-current')
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBeNull()
    })
  })

  describe('error state', () => {
    it('exposes an error when the API rejects', async () => {
      ApiClient.setFetch(() =>
        Promise.resolve({
          ok: false,
          status: 500,
          clone: () => ({
            ok: false,
            status: 500,
            json: () => Promise.resolve({ message: 'Server boom' }),
          }),
          json: () => Promise.resolve({ message: 'Server boom' }),
        }),
      )

      const { result } = renderHook(() => useAppointmentsByDate('2026-08-05'))

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.error).not.toBeNull()
      expect(result.current.appointments).toEqual([])
    })
  })

  describe('refetch', () => {
    it('re-fetches the current date on demand', async () => {
      const { result } = renderHook(() => useAppointmentsByDate('2026-08-05'))

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.appointments[0].id).toBe('appt-1')

      await act(async () => {
        await result.current.refetch()
      })
      await waitFor(() => {
        expect(result.current.appointments[0].id).toBe('appt-1')
      })
    })
  })
})
