import { renderHook, waitFor, act } from '@testing-library/react'
import { useMedicalRecords } from '../../../src/features/medical-records/hooks/useMedicalRecords'
import { seedAll } from '../../../src/shared/api/seedData'
import ApiClient from '../../../src/shared/api/client'

describe('useMedicalRecords', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    seedAll()
  })

  it('loads seeded records on mount', async () => {
    const { result } = renderHook(() => useMedicalRecords())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.data.length).toBeGreaterThan(0)
  })

  it('loading starts true and becomes false', async () => {
    const { result } = renderHook(() => useMedicalRecords())
    expect(result.current.loading).toBe(true)
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })

  it('error is null on success', async () => {
    const { result } = renderHook(() => useMedicalRecords())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.error).toBeNull()
  })

  it('refetch reloads data', async () => {
    const { result } = renderHook(() => useMedicalRecords())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    const initialCount = result.current.data.length

    act(() => {
      result.current.refetch()
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.data.length).toBe(initialCount)
  })

  it('error state when API fails', async () => {
    ApiClient.setFetch(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        clone: () => ({
          ok: false,
          status: 500,
          json: () => Promise.resolve({ message: 'Server error' }),
        }),
        json: () => Promise.resolve({ message: 'Server error' }),
      }),
    )

    const { result } = renderHook(() => useMedicalRecords())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.error).not.toBeNull()
    expect(result.current.data).toEqual([])

    ApiClient.setFetch(null)
  })
})
