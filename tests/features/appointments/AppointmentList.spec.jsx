import { render, screen, fireEvent } from '@testing-library/react'
import { AppointmentList } from '../../../src/features/appointments/components/AppointmentList'

const mockAppointments = [
  {
    id: 'appt-1',
    petId: 'pet-1',
    vetId: 'vet-1',
    serviceId: 'service-1',
    dateTime: '2026-08-05T09:00:00.000Z',
    status: 'scheduled',
    reason: 'Annual checkup',
    durationMinutes: 30,
  },
  {
    id: 'appt-2',
    petId: 'pet-3',
    vetId: 'vet-2',
    serviceId: 'service-3',
    dateTime: '2026-08-06T11:30:00.000Z',
    status: 'completed',
    reason: 'Spay procedure',
    durationMinutes: 120,
  },
  {
    id: 'appt-3',
    petId: 'pet-2',
    vetId: 'vet-1',
    serviceId: 'service-2',
    dateTime: '2026-08-04T14:00:00.000Z',
    status: 'cancelled',
    reason: 'Rabies vaccination',
    durationMinutes: 15,
  },
  {
    id: 'appt-4',
    petId: 'pet-4',
    vetId: 'vet-1',
    serviceId: 'service-1',
    dateTime: '2026-08-07T10:00:00.000Z',
    status: 'scheduled',
    reason: 'Dental cleaning',
    durationMinutes: 45,
  },
]

describe('AppointmentList', () => {
  describe('Filtering', () => {
    it('renders all appointments initially', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      expect(screen.getByText('4 appointments')).toBeInTheDocument()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
      expect(screen.getByText('Spay procedure')).toBeInTheDocument()
      expect(screen.getByText('Rabies vaccination')).toBeInTheDocument()
      expect(screen.getByText('Dental cleaning')).toBeInTheDocument()
    })

    it('filters by status', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      fireEvent.change(screen.getByLabelText('Status'), {
        target: { value: 'scheduled' },
      })
      expect(screen.getByText('2 appointments (filtered)')).toBeInTheDocument()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
      expect(screen.getByText('Dental cleaning')).toBeInTheDocument()
      expect(screen.queryByText('Spay procedure')).not.toBeInTheDocument()
      expect(screen.queryByText('Rabies vaccination')).not.toBeInTheDocument()
    })

    it('filters by text search', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      fireEvent.change(screen.getByLabelText('Search'), {
        target: { value: 'checkup' },
      })
      expect(screen.getByText('1 appointment (filtered)')).toBeInTheDocument()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
      expect(screen.queryByText('Spay procedure')).not.toBeInTheDocument()
    })

    it('combines multiple filters', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      fireEvent.change(screen.getByLabelText('Status'), {
        target: { value: 'scheduled' },
      })
      fireEvent.change(screen.getByLabelText('Search'), {
        target: { value: 'dental' },
      })
      expect(screen.getByText('1 appointment (filtered)')).toBeInTheDocument()
      expect(screen.getByText('Dental cleaning')).toBeInTheDocument()
      expect(screen.queryByText('Annual checkup')).not.toBeInTheDocument()
    })

    it('shows empty state when no matches', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      fireEvent.change(screen.getByLabelText('Search'), {
        target: { value: 'nonexistent' },
      })
      expect(screen.getByText('0 appointments (filtered)')).toBeInTheDocument()
      expect(screen.getByText('No appointments match your filters.')).toBeInTheDocument()
    })
  })

  describe('Sorting', () => {
    it('sorts by date ascending by default', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      const rows = screen.getAllByRole('row')
      // Header row + 4 data rows
      expect(rows.length).toBe(5)
      // First data row should be the earliest date (appt-3: Aug 4)
      expect(rows[1]).toHaveTextContent('Rabies vaccination')
      // Last data row should be the latest date (appt-4: Aug 7)
      expect(rows[4]).toHaveTextContent('Dental cleaning')
    })

    it('sorts by date descending on header click', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      // Click the Date & Time header (first sortable column)
      const dateHeader = screen.getAllByRole('columnheader')[0]
      fireEvent.click(dateHeader)
      const rows = screen.getAllByRole('row')
      // First data row should be the latest date (appt-4: Aug 7)
      expect(rows[1]).toHaveTextContent('Dental cleaning')
      // Last data row should be the earliest date (appt-3: Aug 4)
      expect(rows[4]).toHaveTextContent('Rabies vaccination')
    })

    it('sorts by status alphabetically', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      // Click the Status header (third column)
      const statusHeader = screen.getAllByRole('columnheader')[2]
      fireEvent.click(statusHeader)
      const rows = screen.getAllByRole('row')
      // Status order: cancelled, completed, scheduled, scheduled
      expect(rows[1]).toHaveTextContent('cancelled')
      expect(rows[2]).toHaveTextContent('completed')
      expect(rows[3]).toHaveTextContent('scheduled')
      expect(rows[4]).toHaveTextContent('scheduled')
    })

    it('toggles sort direction on repeated click', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      // Click the Status header (third column)
      const statusHeader = screen.getAllByRole('columnheader')[2]
      // First click: asc
      fireEvent.click(statusHeader)
      let rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('cancelled')
      // Second click: desc
      fireEvent.click(statusHeader)
      rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('scheduled')
      expect(rows[4]).toHaveTextContent('cancelled')
    })
  })

  describe('Stable keys', () => {
    it('renders correct row count', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      const rows = screen.getAllByRole('row')
      // Header + 4 data rows
      expect(rows.length).toBe(5)
    })

    it('maintains correct row count after filter', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      expect(screen.getAllByRole('row').length).toBe(5) // header + 4 rows
      fireEvent.change(screen.getByLabelText('Status'), {
        target: { value: 'scheduled' },
      })
      expect(screen.getAllByRole('row').length).toBe(3) // header + 2 rows
    })

    it('filter + sort produces correct order', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      // Filter to scheduled only
      fireEvent.change(screen.getByLabelText('Status'), {
        target: { value: 'scheduled' },
      })
      // Default sort is already by date ascending, so we don't need to click
      const rows = screen.getAllByRole('row')
      // Both are scheduled, order should be by date ascending
      expect(rows[1]).toHaveTextContent('Annual checkup')
      expect(rows[2]).toHaveTextContent('Dental cleaning')
    })

    it('shows status badges for each appointment', () => {
      render(<AppointmentList appointments={mockAppointments} />)
      // Use getAllByText to find multiple elements with same text
      const scheduledBadges = screen.getAllByText('scheduled')
      expect(scheduledBadges.length).toBe(2)
      expect(screen.getByText('completed')).toBeInTheDocument()
      expect(screen.getByText('cancelled')).toBeInTheDocument()
    })
  })

  describe('Loading and error states', () => {
    it('shows loading state', () => {
      render(<AppointmentList loading={true} />)
      expect(screen.getByText('Loading appointments...')).toBeInTheDocument()
    })

    it('shows error state', () => {
      render(
        <AppointmentList error={{ message: 'Failed to load data' }} />,
      )
      expect(screen.getByText('Failed to load data')).toBeInTheDocument()
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })
  })
})
