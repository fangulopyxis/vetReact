import { renderHook, act, waitFor } from '@testing-library/react'
import { useOwnerSearch } from '../../../src/features/owners/hooks/useOwnerSearch'

describe('useOwnerSearch', () => {
  it('returns 10000 owners on mount', () => {
    const { result } = renderHook(() => useOwnerSearch())
    expect(result.current.results).toHaveLength(10000)
    expect(result.current.total).toBe(10000)
  })

  it('includes seed owner Sarah Johnson at index 0', () => {
    const { result } = renderHook(() => useOwnerSearch())
    expect(result.current.results[0].firstName).toBe('Sarah')
    expect(result.current.results[0].lastName).toBe('Johnson')
  })

  it('isPending starts as false', () => {
    const { result } = renderHook(() => useOwnerSearch())
    expect(result.current.isPending).toBe(false)
  })

  it('filters by first name', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('Sarah')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeGreaterThan(0)
    expect(result.current.results.length).toBeLessThan(10000)
    result.current.results.forEach((o) => {
      expect(o.firstName.toLowerCase()).toContain('sarah')
    })
  })

  it('filters by last name', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('Rodriguez')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeGreaterThan(0)
    expect(result.current.results.length).toBeLessThan(10000)
    result.current.results.forEach((o) => {
      expect(o.lastName.toLowerCase()).toContain('rodriguez')
    })
  })

  it('filters by email', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('sarah.j')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeGreaterThan(0)
    result.current.results.forEach((o) => {
      expect(o.email.toLowerCase()).toContain('sarah.j')
    })
  })

  it('filters by city', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('Austin')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeGreaterThan(0)
    expect(result.current.results.length).toBeLessThan(10000)
    result.current.results.forEach((o) => {
      expect(o.address.city.toLowerCase()).toContain('austin')
    })
  })

  it('search is case-insensitive', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('SARAH')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeGreaterThan(0)
    const hasSarah = result.current.results.some(
      (o) => o.firstName === 'Sarah',
    )
    expect(hasSarah).toBe(true)
  })

  it('empty query restores all owners', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('Sarah')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results.length).toBeLessThan(10000)

    act(() => {
      result.current.handleSearch('')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results).toHaveLength(10000)
  })

  it('returns no results for unmatched query', async () => {
    const { result } = renderHook(() => useOwnerSearch())
    act(() => {
      result.current.handleSearch('zzzznonexistent')
    })
    await waitFor(() => {
      expect(result.current.isPending).toBe(false)
    })
    expect(result.current.results).toHaveLength(0)
  })
})
