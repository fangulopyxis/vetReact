import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import { BookingForm } from '../../../src/features/scheduling/components/BookingForm'
import ApiClient from '../../../src/shared/api/client'
import { seedAll } from '../../../src/shared/api/seedData'

describe('BookingForm', () => {
  const defaultProps = {
    vetId: 'vet-1',
    vetName: 'John Doe',
    slot: { id: 'slot-09:00', startTime: '09:00', endTime: '09:30' },
    date: '2026-08-05',
    onSuccess: jest.fn(),
    onCancel: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    ApiClient.setFetch(null)
    seedAll()
  })

  afterEach(() => {
    ApiClient.setFetch(null)
  })

  it('renders slot info correctly', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })
    expect(screen.getByText('09:00 – 09:30')).toBeInTheDocument()
    expect(screen.getByText('Dr. John Doe')).toBeInTheDocument()
  })

  it('renders pet and service selects', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })
    await waitFor(() => {
      expect(screen.getByLabelText(/Pet/)).toBeInTheDocument()
    })
    expect(screen.getByLabelText(/Service/)).toBeInTheDocument()
  })

  it('renders reason and duration inputs', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })
    expect(screen.getByLabelText(/Reason/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Duration/)).toBeInTheDocument()
  })

  it('renders submit and cancel buttons', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })
    expect(screen.getByText('Book Appointment')).toBeInTheDocument()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
  })

  it('calls onCancel when cancel button is clicked', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })
    fireEvent.click(screen.getByText('Cancel'))
    expect(defaultProps.onCancel).toHaveBeenCalledTimes(1)
  })

  it('fills form and submits successfully', async () => {
    await act(async () => {
      render(<BookingForm {...defaultProps} />)
    })

    await waitFor(() => {
      const petSelect = screen.getByLabelText(/Pet/)
      expect(petSelect.options.length).toBeGreaterThan(1)
    })

    fireEvent.change(screen.getByLabelText(/Pet/), {
      target: { value: 'pet-1' },
    })
    fireEvent.change(screen.getByLabelText(/Service/), {
      target: { value: 'service-1' },
    })
    fireEvent.change(screen.getByLabelText(/Reason/), {
      target: { value: 'Annual checkup' },
    })

    fireEvent.click(screen.getByText('Book Appointment'))

    await waitFor(() => {
      expect(defaultProps.onSuccess).toHaveBeenCalledTimes(1)
    })
  })
})
