import { act, renderHook, waitFor } from '@testing-library/react'
import useAvailability from '../../../src/features/availability/hooks/useAvailability'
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

describe('useAvailability', () => {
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
    it('starts in a loading state and resolves with availability slots', async () => {
      const { result } = renderHook(() =>
        useAvailability('vet-1', '2026-08-04'),
      )

      expect(result.current.loading).toBe(true)
      expect(result.current.error).toBeNull()
      expect(result.current.data).toEqual([])

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.data).toHaveLength(3)
      expect(result.current.data[0].vetId).toBe('vet-1')
      expect(result.current.data[0].date).toBe('2026-08-04')
      expect(result.current.error).toBeNull()
    })

    it('does not fetch when vetId is falsy', async () => {
      const { result } = renderHook(() => useAvailability(null, '2026-08-04'))

      expect(result.current.loading).toBe(false)
      expect(result.current.data).toEqual([])
      expect(result.current.error).toBeNull()
    })

    it('does not fetch when date is falsy', async () => {
      const { result } = renderHook(() => useAvailability('vet-1', null))

      expect(result.current.loading).toBe(false)
      expect(result.current.data).toEqual([])
      expect(result.current.error).toBeNull()
    })
  })

  describe('dependency updates', () => {
    it('re-fetches when vetId changes', async () => {
      const { result, rerender } = renderHook(
        ({ vetId, date }) => useAvailability(vetId, date),
        { initialProps: { vetId: 'vet-1', date: '2026-08-04' } },
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(3)

      rerender({ vetId: 'vet-2', date: '2026-08-04' })

      expect(result.current.loading).toBe(true)

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(2)
      expect(result.current.data[0].vetId).toBe('vet-2')
      expect(result.current.error).toBeNull()
    })

    it('re-fetches when date changes', async () => {
      const { result, rerender } = renderHook(
        ({ vetId, date }) => useAvailability(vetId, date),
        { initialProps: { vetId: 'vet-1', date: '2026-08-04' } },
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(3)

      rerender({ vetId: 'vet-1', date: '2026-08-05' })

      expect(result.current.loading).toBe(true)

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(2)
      expect(result.current.data[0].date).toBe('2026-08-05')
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

      const { result } = renderHook(() =>
        useAvailability('vet-1', '2026-08-04'),
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.error).not.toBeNull()
      expect(result.current.data).toEqual([])
    })
  })

  describe('refetch', () => {
    it('re-fetches the current vet and date on demand', async () => {
      const { result } = renderHook(() =>
        useAvailability('vet-1', '2026-08-04'),
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
      expect(result.current.data).toHaveLength(3)

      await act(async () => {
        await result.current.refetch()
      })
      await waitFor(() => {
        expect(result.current.data).toHaveLength(3)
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
        useAvailability('vet-1', '2026-08-04'),
      )

      await waitFor(() => {
        expect(result.current.loading).toBe(true)
      })

      unmount()

      act(() => {
        deferred.resolve([
          {
            id: 'late',
            vetId: 'vet-1',
            date: '2026-08-04',
            startTime: '11:00',
            endTime: '11:30',
            available: true,
          },
        ])
      })

      await waitFor(() => {
        expect(result.current.loading).toBe(true)
      })
    })
  })
})
