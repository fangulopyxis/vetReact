import { act, renderHook, waitFor } from '@testing-library/react'
import useAppointments from '../../../src/features/appointments/hooks/useAppointments'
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

describe('useAppointments', () => {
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
      const { result } = renderHook(() => useAppointments('2026-08-05'))

      expect(result.current.loading).toBe(true)
      expect(result.current.error).toBeNull()
      expect(result.current.data).toEqual([])

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.data).toHaveLength(1)
      expect(result.current.data[0].id).toBe('appt-1')
      expect(result.current.error).toBeNull()
    })
  })

  describe('dependency updates', () => {
    it('re-fetches when date changes', async () => {
      const { result, rerender } = renderHook(
        ({ date }) => useAppointments(date),
        { initialProps: { date: '2026-08-05' } },
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data[0].id).toBe('appt-1')

      rerender({ date: '2026-08-06' })

      expect(result.current.loading).toBe(true)

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(1)
      expect(result.current.data[0].id).toBe('appt-2')
      expect(result.current.error).toBeNull()
    })
  })

  describe('error handling', () => {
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

      const { result } = renderHook(() => useAppointments('2026-08-05'))

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.error).not.toBeNull()
      expect(result.current.data).toEqual([])
    })
  })

  describe('refetch', () => {
    it('re-fetches the current date on demand', async () => {
      const { result } = renderHook(() => useAppointments('2026-08-05'))

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data[0].id).toBe('appt-1')

      await act(async () => {
        await result.current.refetch()
      })
      await waitFor(() => {
        expect(result.current.data[0].id).toBe('appt-1')
      })
    })
  })

  describe('cleanup behavior', () => {
    it('aborts an in-flight request on unmount', async () => {
      const deferred = createDeferred()
      ApiClient.setFetch(() =>
        deferred.promise.then((data) => buildMockResponse(data)),
      )

      const { result, unmount } = renderHook(() =>
        useAppointments('2026-08-05'),
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(true)
      })

      unmount()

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
        expect(result.current.loading).toBe(true)
      })
    })
  })
})
