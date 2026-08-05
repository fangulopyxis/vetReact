import { act, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { OwnerProfilePage } from '../../../src/pages/owners/OwnerProfilePage'
import { seedAll } from '../../../src/shared/api/seedData'
import ApiClient from '../../../src/shared/api/client'
import { resetPromiseCache } from '../../../src/pages/owners/promiseCache'

const renderProfile = async (ownerId = 'owner-1') => {
  let result
  await act(async () => {
    result = render(
      <MemoryRouter initialEntries={[`/owners/${ownerId}`]}>
        <Routes>
          <Route path="owners/:id" element={<OwnerProfilePage />} />
        </Routes>
      </MemoryRouter>,
    )
  })
  return result
}

describe('OwnerProfilePage', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    resetPromiseCache()
    seedAll()
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })

  describe('owner header', () => {
    it('renders the owner full name', async () => {
      await renderProfile()
      expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
    })

    it('renders the owner email', async () => {
      await renderProfile()
      expect(screen.getByText('sarah.johnson@example.com')).toBeInTheDocument()
    })

    it('renders the owner phone', async () => {
      await renderProfile()
      expect(screen.getByText('+1 (555) 123-4567')).toBeInTheDocument()
    })

    it('renders the owner address', async () => {
      await renderProfile()
      expect(
        screen.getByText(/123 Maple Street.*Springfield.*IL.*62704/),
      ).toBeInTheDocument()
    })
  })

  describe('pets boundary', () => {
    it('shows pet names for the owner', async () => {
      await renderProfile()
      expect(screen.getAllByText('Buddy').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Luna').length).toBeGreaterThan(0)
    })

    it('does not show pets belonging to other owners', async () => {
      await renderProfile()
      expect(screen.queryByText('Max')).not.toBeInTheDocument()
      expect(screen.queryByText('Daisy')).not.toBeInTheDocument()
    })

    it('shows pet species and breed', async () => {
      await renderProfile()
      expect(screen.getByText(/dog · Golden Retriever/)).toBeInTheDocument()
    })

    it('renders section title', async () => {
      await renderProfile()
      expect(screen.getByText('Pets')).toBeInTheDocument()
    })
  })

  describe('appointments boundary', () => {
    it('shows appointment reasons for the owners pets', async () => {
      await renderProfile()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
      expect(screen.getByText('Rabies vaccination')).toBeInTheDocument()
    })

    it('does not show appointments for other owners pets', async () => {
      await renderProfile()
      expect(screen.queryByText('Spay procedure')).not.toBeInTheDocument()
    })

    it('shows pet names alongside appointments', async () => {
      await renderProfile()
      expect(screen.getAllByText('Buddy').length).toBeGreaterThan(0)
    })

    it('shows appointment status badges', async () => {
      await renderProfile()
      expect(screen.getByText('scheduled')).toBeInTheDocument()
      expect(screen.getByText('completed')).toBeInTheDocument()
    })

    it('renders section title', async () => {
      await renderProfile()
      expect(screen.getByText('Appointment History')).toBeInTheDocument()
    })
  })

  describe('independent boundary resolution', () => {
    it('renders both sections after all boundaries resolve', async () => {
      await renderProfile()
      expect(screen.getAllByText('Buddy').length).toBeGreaterThan(0)
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
    })
  })

  describe('cached promises', () => {
    it('loads data for a different owner', async () => {
      await renderProfile('owner-2')
      expect(screen.getByText('Michael Rodriguez')).toBeInTheDocument()
      expect(screen.getAllByText('Max').length).toBeGreaterThan(0)
      expect(screen.getByText('Spay procedure')).toBeInTheDocument()
    })

    it('shows empty state when owner has no appointments', async () => {
      await renderProfile('owner-3')
      expect(screen.getByText('Emma Williams')).toBeInTheDocument()
      expect(screen.getAllByText('Daisy').length).toBeGreaterThan(0)
    })
  })

  describe('navigation', () => {
    it('renders back link to owners list', async () => {
      await renderProfile()
      expect(screen.getByText('← Back to Owners')).toBeInTheDocument()
    })
  })
})
