import { renderHook, waitFor } from '@testing-library/react'
import { useOwners } from '../../../src/features/owners/hooks/useOwners'
import ApiClient from '../../../src/shared/api/client'
import seedOwners from '../../../src/features/owners/api/seed'
import { seedAll } from '../../../src/shared/api/seedData'

describe('useOwners hook', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    seedAll()
  })

  it('loads seeded owners into the store on mount', async () => {
    const { result } = renderHook(() => useOwners())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.owners.length).toBe(seedOwners.length)
    expect(result.current.error).toBeNull()
  })

  it('exposes a create function that appends a new owner', async () => {
    const { result } = renderHook(() => useOwners())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    const before = result.current.owners.length
    const res = await result.current.create({
      firstName: 'New',
      lastName: 'Owner',
      email: 'new@example.com',
      phone: '+1 (555) 000-0000',
      address: { street: '1 St', city: 'Town', state: 'CA', zip: '90000' },
    })
    expect(res.ok).toBe(true)
    await waitFor(() => {
      expect(result.current.owners.length).toBe(before + 1)
    })
    expect(
      result.current.owners[result.current.owners.length - 1].firstName,
    ).toBe('New')
  })

  it('exposes a refetch function that re-fetches the list', async () => {
    const { result } = renderHook(() => useOwners())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    const before = result.current.owners.length
    await result.current.refetch()
    await waitFor(() => {
      expect(result.current.owners.length).toBe(before)
    })
  })

  it('sets error when the API rejects', async () => {
    ApiClient.setFetch(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        clone: () => ({
          ok: false,
          status: 500,
          json: () => Promise.resolve({ message: 'boom' }),
        }),
        json: () => Promise.resolve({ message: 'boom' }),
      }),
    )
    const { result } = renderHook(() => useOwners())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.error).not.toBeNull()
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })
})
