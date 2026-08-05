import { renderHook, waitFor } from '@testing-library/react'
import { useSchedulingGrid } from '../../../src/features/scheduling/hooks'
import ApiClient from '../../../src/shared/api/client'
import { seedAll } from '../../../src/shared/api/seedData'

describe('useSchedulingGrid', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    ApiClient.setFetch(null)
    seedAll()
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })

  it('returns loading state initially', () => {
    const { result } = renderHook(() => useSchedulingGrid('2026-08-05'))
    expect(result.current.loading).toBe(true)
  })

  it('resolves with grid data after loading', async () => {
    const { result } = renderHook(() => useSchedulingGrid('2026-08-05'))
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.vets).toBeDefined()
    expect(result.current.timeSlots).toBeDefined()
    expect(result.current.gridData).toBeDefined()
  })

  it('generates time slots with memoized reference', async () => {
    const { result, rerender } = renderHook(
      ({ date }) => useSchedulingGrid(date),
      { initialProps: { date: '2026-08-05' } },
    )
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    const firstSlots = result.current.timeSlots

    rerender({ date: '2026-08-06' })
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    const secondSlots = result.current.timeSlots

    expect(firstSlots).toBe(secondSlots)
  })

  it('returns error state on API failure', async () => {
    const originalGet = ApiClient.get
    ApiClient.get = () =>
      Promise.resolve({ ok: false, error: { message: 'Server error' } })

    const { result } = renderHook(() => useSchedulingGrid('2026-08-05'))
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.error).toBeTruthy()

    ApiClient.get = originalGet
  })
})
