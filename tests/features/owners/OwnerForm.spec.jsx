import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { OwnerForm } from '../../../src/features/owners/components/OwnerForm'
import ApiClient from '../../../src/shared/api/client'

const submitButton = () => screen.getByRole('button', { name: /create owner/i })

describe('OwnerForm', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
  })

  const renderInRouter = (initialEntries = ['/owners/new']) =>
    render(
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/owners/new" element={<OwnerForm />} />
          <Route path="/owners" element={<div>owners-list-page</div>} />
        </Routes>
      </MemoryRouter>,
    )

  it('renders all expected input fields', () => {
    renderInRouter()
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/street/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/state/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/zip/i)).toBeInTheDocument()
    expect(submitButton()).toBeInTheDocument()
  })

  it('shows validation errors for an empty submission', async () => {
    renderInRouter()
    fireEvent.click(submitButton())
    await waitFor(() => {
      expect(screen.getByText(/firstName is required/)).toBeInTheDocument()
    })
    expect(screen.getByText(/email is required/)).toBeInTheDocument()
  })

  it('rejects an invalid email on submit', async () => {
    renderInRouter()
    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: 'Jane' },
    })
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: 'Doe' },
    })
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'not-an-email' },
    })
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: '+1 (555) 000-0000' },
    })
    fireEvent.click(submitButton())
    await waitFor(() => {
      expect(
        screen.getByText(/email must be a valid email address/),
      ).toBeInTheDocument()
    })
  })

  it('creates an owner and navigates to the list on success', async () => {
    renderInRouter()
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
    fireEvent.click(submitButton())

    await waitFor(() => {
      expect(screen.getByText('owners-list-page')).toBeInTheDocument()
    })

    const store = ApiClient.getMockStore()
    const created = store.owners.find((o) => o.email === 'jane@example.com')
    expect(created).toBeDefined()
    expect(created.firstName).toBe('Jane')
  })

  it('renders a cancel button that navigates to the list', async () => {
    renderInRouter()
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }))
    await waitFor(() => {
      expect(screen.getByText('owners-list-page')).toBeInTheDocument()
    })
  })
})
