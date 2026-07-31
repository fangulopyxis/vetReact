import ApiClient from '../../src/shared/api/client'
import seedOwners from '../../src/features/owners/api/seed'
import seedPets from '../../src/features/pets/api/seed'

describe('ApiClient (mock implementation)', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    ApiClient.setMockStore({
      owners: JSON.parse(JSON.stringify(seedOwners)),
      pets: JSON.parse(JSON.stringify(seedPets)),
    })
  })

  describe('list operations', () => {
    it('GET /api/owners returns all seeded owners', async () => {
      const result = await ApiClient.get({ path: '/api/owners' })
      expect(result.ok).toBe(true)
      expect(result.status).toBe(200)
      expect(Array.isArray(result.data.data)).toBe(true)
      expect(result.data.data.length).toBe(seedOwners.length)
    })

    it('GET /api/pets returns all seeded pets', async () => {
      const result = await ApiClient.get({ path: '/api/pets' })
      expect(result.ok).toBe(true)
      expect(result.data.data).toHaveLength(seedPets.length)
    })
  })

  describe('get by id', () => {
    it('returns the matching owner for an existing id', async () => {
      const result = await ApiClient.get(
        { path: '/api/owners/:id' },
        { params: { id: 'owner-1' } },
      )
      expect(result.ok).toBe(true)
      expect(result.data.data.id).toBe('owner-1')
      expect(result.data.data.firstName).toBe('Sarah')
    })

    it('returns 404 for a non-existent owner id', async () => {
      const result = await ApiClient.get(
        { path: '/api/owners/:id' },
        { params: { id: 'nope' } },
      )
      expect(result.ok).toBe(false)
      expect(result.status).toBe(404)
    })

    it('returns 404 for a non-existent pet id', async () => {
      const result = await ApiClient.get(
        { path: '/api/pets/:id' },
        { params: { id: 'nope' } },
      )
      expect(result.ok).toBe(false)
      expect(result.status).toBe(404)
    })
  })

  describe('create (POST)', () => {
    it('creates a new owner and returns 201', async () => {
      const newOwner = {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
      }
      const result = await ApiClient.post(
        { path: '/api/owners' },
        { body: newOwner },
      )
      expect(result.ok).toBe(true)
      expect(result.status).toBe(201)
      expect(result.data.data.firstName).toBe('Test')
    })

    it('increments the list after creating an owner', async () => {
      await ApiClient.post(
        { path: '/api/owners' },
        { body: { firstName: 'X', lastName: 'Y' } },
      )
      const list = await ApiClient.get({ path: '/api/owners' })
      expect(list.data.data.length).toBe(seedOwners.length + 1)
    })
  })

  describe('update (PUT)', () => {
    it('updates an existing owner and returns 200', async () => {
      const result = await ApiClient.put(
        { path: '/api/owners/:id' },
        { params: { id: 'owner-1' }, body: { firstName: 'Updated' } },
      )
      expect(result.ok).toBe(true)
      expect(result.data.data.firstName).toBe('Updated')
    })

    it('returns 404 when updating a non-existent owner', async () => {
      const result = await ApiClient.put(
        { path: '/api/owners/:id' },
        { params: { id: 'nope' }, body: { firstName: 'X' } },
      )
      expect(result.ok).toBe(false)
      expect(result.status).toBe(404)
    })
  })

  describe('delete (DELETE)', () => {
    it('removes an existing owner and returns 204', async () => {
      const result = await ApiClient.delete(
        { path: '/api/owners/:id' },
        { params: { id: 'owner-1' } },
      )
      expect(result.ok).toBe(true)
      expect(result.status).toBe(204)
      expect(result.data).toBeNull()
    })

    it('removes the owner from the list', async () => {
      await ApiClient.delete(
        { path: '/api/owners/:id' },
        { params: { id: 'owner-1' } },
      )
      const list = await ApiClient.get({ path: '/api/owners' })
      expect(list.data.data.length).toBe(seedOwners.length - 1)
    })
  })

  describe('query filtering', () => {
    it('filters appointments by pet id', async () => {
      ApiClient.setMockStore({
        appointments: [
          { id: 'a1', petId: 'pet-1', vetId: 'vet-1', serviceId: 'service-1' },
          { id: 'a2', petId: 'pet-1', vetId: 'vet-2', serviceId: 'service-2' },
          { id: 'a3', petId: 'pet-3', vetId: 'vet-1', serviceId: 'service-1' },
        ],
      })
      const result = await ApiClient.get(
        { path: '/api/appointments' },
        { query: { petId: 'pet-1' } },
      )
      expect(result.ok).toBe(true)
      expect(result.data.data).toHaveLength(2)
    })

    it('filters appointments by vet id', async () => {
      ApiClient.setMockStore({
        appointments: [
          { id: 'a1', petId: 'pet-1', vetId: 'vet-1' },
          { id: 'a2', petId: 'pet-3', vetId: 'vet-2' },
        ],
      })
      const result = await ApiClient.get(
        { path: '/api/appointments' },
        { query: { vetId: 'vet-2' } },
      )
      expect(result.data.data).toHaveLength(1)
      expect(result.data.data[0].id).toBe('a2')
    })
  })

  describe('unknown routes', () => {
    it('returns 404 for an unregistered endpoint', async () => {
      const result = await ApiClient.get({ path: '/api/unknown-resource' })
      expect(result.ok).toBe(false)
      expect(result.status).toBe(404)
    })

    it('returns 404 for an unsupported HTTP method on a known path', async () => {
      const result = await ApiClient.patch({ path: '/api/health' })
      expect(result.ok).toBe(false)
      expect(result.status).toBe(404)
    })
  })

  describe('resetMockStore', () => {
    it('clears all seeded data', () => {
      ApiClient.resetMockStore()
      const store = ApiClient.getMockStore()
      expect(Object.keys(store)).toHaveLength(0)
    })
  })
})
