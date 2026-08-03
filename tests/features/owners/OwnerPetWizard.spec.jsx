import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { OwnerPetWizard } from '../../../src/features/owners/components'
import ApiClient from '../../../src/shared/api/client'

const nextButton = () => screen.getByRole('button', { name: /next/i })
const backButton = () => screen.getByRole('button', { name: /back/i })
const cancelButton = () => screen.getByRole('button', { name: /cancel/i })
const submitButton = () =>
  screen.getByRole('button', { name: /register owner & pet/i })
const theForm = (container) => container.querySelector('form')

const fillOwnerValid = () => {
  fireEvent.change(screen.getByLabelText(/first name/i), {
    target: { value: 'Jane' },
  })
  fireEvent.change(screen.getByLabelText(/last name/i), {
    target: { value: 'Doe' },
  })
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'jane@example.com' },
  })
  fireEvent.change(screen.getByLabelText(/phone/i), {
    target: { value: '+1 (555) 000-0000' },
  })
}

describe('OwnerPetWizard', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })

  const renderInRouter = (initialEntries = ['/owners/new']) =>
    render(
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/owners/new" element={<OwnerPetWizard />} />
          <Route path="/owners" element={<div>owners-list-page</div>} />
        </Routes>
      </MemoryRouter>,
    )

  describe('step 1 - owner form', () => {
    it('renders owner fields on mount', () => {
      renderInRouter()
      expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
      expect(nextButton()).toBeInTheDocument()
    })

    it('shows validation errors when clicking Next with empty fields', async () => {
      renderInRouter()
      fireEvent.click(nextButton())
      await waitFor(() => {
        expect(screen.getByText(/firstName is required/)).toBeInTheDocument()
      })
      expect(screen.getByText(/email is required/)).toBeInTheDocument()
    })

    it('advances to pet step when owner data is valid', () => {
      renderInRouter()
      fillOwnerValid()
      fireEvent.click(nextButton())
      expect(screen.getByLabelText(/pet name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/species/i)).toBeInTheDocument()
    })
  })

  describe('step 2 - pet form', () => {
    const goToPetStep = () => {
      const result = renderInRouter()
      fillOwnerValid()
      fireEvent.click(nextButton())
      return result
    }

    it('renders pet fields', () => {
      goToPetStep()
      expect(screen.getByLabelText(/pet name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/species/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/breed/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/gender/i)).toBeInTheDocument()
      expect(submitButton()).toBeInTheDocument()
    })

    it('navigates back to owner step', () => {
      goToPetStep()
      fireEvent.click(backButton())
      expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
    })

    it('shows validation errors for empty pet name on submit', async () => {
      const { container } = goToPetStep()
      fireEvent.submit(theForm(container))
      await waitFor(() => {
        expect(screen.getByText(/name is required/)).toBeInTheDocument()
      })
    })
  })

  describe('submission', () => {
    it('creates owner and pet, then navigates to /owners', async () => {
      renderInRouter()
      fillOwnerValid()
      fireEvent.click(nextButton())

      fireEvent.change(screen.getByLabelText(/pet name/i), {
        target: { value: 'Rex' },
      })

      fireEvent.click(submitButton())

      await waitFor(() => {
        expect(screen.getByText('owners-list-page')).toBeInTheDocument()
      })

      const store = ApiClient.getMockStore()
      const owner = store.owners.find((o) => o.email === 'jane@example.com')
      expect(owner).toBeDefined()

      const pet = store.pets.find((p) => p.ownerId === owner.id)
      expect(pet).toBeDefined()
      expect(pet.name).toBe('Rex')
    })

    it('shows error message on API failure', async () => {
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

      renderInRouter()
      fillOwnerValid()
      fireEvent.click(nextButton())

      fireEvent.change(screen.getByLabelText(/pet name/i), {
        target: { value: 'Rex' },
      })

      fireEvent.click(submitButton())

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/Server boom/i)
      })
    })
  })

  describe('navigation', () => {
    it('cancel navigates to /owners', async () => {
      renderInRouter()
      fireEvent.click(cancelButton())
      await waitFor(() => {
        expect(screen.getByText('owners-list-page')).toBeInTheDocument()
      })
    })
  })
})
