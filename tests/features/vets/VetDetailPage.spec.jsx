import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { VetDetailPage } from '../../../src/pages/vets/VetDetailPage'
import { seedAll } from '../../../src/shared/api/seedData'
import ApiClient from '../../../src/shared/api/client'
import AppointmentsApi from '../../../src/features/appointments/api'

const renderVetProfile = (vetId = 'vet-1') =>
  render(
    <MemoryRouter initialEntries={[`/vets/${vetId}`]}>
      <Routes>
        <Route path="vets/:id" element={<VetDetailPage />} />
      </Routes>
    </MemoryRouter>,
  )

const waitForReady = () =>
  waitFor(() => {
    expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
    expect(screen.queryByTestId('loading-slots')).not.toBeInTheDocument()
  })

describe('VetDetailPage', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    ApiClient.setFetch(null)
    seedAll()
  })

  afterEach(() => {
    jest.restoreAllMocks()
    ApiClient.setFetch(null)
  })

  describe('page rendering', () => {
    it('renders the veterinarian name', async () => {
      renderVetProfile()
      await waitForReady()
      const heading = screen.getByRole('heading', { level: 1 })
      expect(within(heading).getByText(/Jennifer Anderson/)).toBeInTheDocument()
    })

    it('renders the veterinarian specialization', async () => {
      renderVetProfile()
      await waitForReady()
      const info = screen.getByTestId('info')
      expect(within(info).getByText('general')).toBeInTheDocument()
    })

    it('renders the back link', () => {
      renderVetProfile()
      expect(screen.getByText('← Back to veterinarians')).toBeInTheDocument()
    })

    it('shows not found when vet does not exist', async () => {
      renderVetProfile('nonexistent')
      await waitForReady()
      expect(screen.getByText('Veterinarian not found.')).toBeInTheDocument()
    })
  })

  describe('loading state', () => {
    it('shows loading text while veterinarian data loads', () => {
      renderVetProfile()
      expect(screen.getByTestId('loading')).toBeInTheDocument()
    })

    it('hides loading after data resolves', async () => {
      renderVetProfile()
      await waitForReady()
    })
  })

  describe('availability loading', () => {
    it('loads availability and renders the scheduling grid', async () => {
      renderVetProfile()
      await waitForReady()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
    })

    it('renders time labels in the grid', async () => {
      renderVetProfile()
      await waitForReady()
      expect(screen.getByText('09:00')).toBeInTheDocument()
      expect(screen.getByText('09:30')).toBeInTheDocument()
    })
  })

  describe('metrics', () => {
    it('displays total slots count', async () => {
      renderVetProfile()
      await waitForReady()
      const metrics = screen.getByText('Total Slots').closest('div')
      expect(within(metrics).getByText('20')).toBeInTheDocument()
    })

    it('displays occupied count', async () => {
      renderVetProfile()
      await waitForReady()
      const metrics = screen.getByText('Occupied').closest('div')
      expect(within(metrics).getByText('1')).toBeInTheDocument()
    })

    it('displays available count', async () => {
      renderVetProfile()
      await waitForReady()
      const metrics = screen.getByText('Total Slots').closest('div')
      expect(metrics).toBeInTheDocument()
      const availableLabel = screen
        .getAllByText('Available')
        .find((el) => el.classList.contains('metricLabel'))
      expect(availableLabel).toBeInTheDocument()
      const metric = availableLabel.closest('div')
      expect(within(metric).getByText('19')).toBeInTheDocument()
    })

    it('displays availability percentage', async () => {
      renderVetProfile()
      await waitForReady()
      const availabilityLabel = screen
        .getAllByText('Availability')
        .find((el) => el.classList.contains('metricLabel'))
      expect(availabilityLabel).toBeInTheDocument()
      const metric = availabilityLabel.closest('div')
      expect(within(metric).getByText('95%')).toBeInTheDocument()
    })
  })

  describe('date change', () => {
    it('reloads availability when date changes', async () => {
      const user = userEvent.setup()
      renderVetProfile()
      await waitForReady()

      const totalBefore = screen.getByText('Total Slots').closest('div')
      expect(within(totalBefore).getByText('20')).toBeInTheDocument()

      const dateInput = screen.getByLabelText('Select date')
      await user.clear(dateInput)
      await user.type(dateInput, '2026-08-07')

      await waitForReady()

      const totalAfter = screen.getByText('Total Slots').closest('div')
      expect(within(totalAfter).getByText('20')).toBeInTheDocument()
      const occupiedAfter = screen.getByText('Occupied').closest('div')
      expect(within(occupiedAfter).getByText('0')).toBeInTheDocument()
    })
  })

  describe('occupied slots', () => {
    it('marks appointment-overlapped slot as booked in the grid', async () => {
      renderVetProfile()
      await waitForReady()
      expect(screen.getByText('Annual checkup')).toBeInTheDocument()
    })
  })

  describe('cancelled appointments', () => {
    it('does not count cancelled appointments as blocking', async () => {
      renderVetProfile()
      await waitForReady()
      const availabilityLabel = screen
        .getAllByText('Availability')
        .find((el) => el.classList.contains('metricLabel'))
      const metric = availabilityLabel.closest('div')
      expect(within(metric).getByText('95%')).toBeInTheDocument()
    })
  })

  describe('empty states', () => {
    it('shows empty state when no slots are available', async () => {
      const appointments = Array.from({ length: 20 }, (_, i) => {
        const hour = 8 + Math.floor(i / 2)
        const minute = (i % 2) * 30
        const pad = (n) => String(n).padStart(2, '0')
        return {
          id: `appt-full-${i}`,
          petId: 'pet-1',
          vetId: 'vet-1',
          serviceId: 'service-1',
          dateTime: `2026-08-10T${pad(hour)}:${pad(minute)}:00.000Z`,
          status: 'scheduled',
          reason: `Appointment ${i}`,
          durationMinutes: 30,
        }
      })
      ApiClient.setMockStore({ appointments })

      renderVetProfile()
      await waitForReady()

      const dateInput = screen.getByLabelText('Select date')
      const user = userEvent.setup()
      await user.clear(dateInput)
      await user.type(dateInput, '2026-08-10')

      await waitFor(() => {
        expect(
          screen.getByText('No available slots for this date.'),
        ).toBeInTheDocument()
      })
    })
  })

  describe('error state', () => {
    it('shows error when appointments retrieval fails', async () => {
      jest
        .spyOn(AppointmentsApi, 'byDate')
        .mockRejectedValue(new Error('Network error'))

      renderVetProfile()

      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument()
      })
      expect(screen.getByText('Network error')).toBeInTheDocument()
    })
  })

  describe('refresh', () => {
    it('renders refresh button after load', async () => {
      renderVetProfile()
      await waitForReady()
      expect(
        screen.getByRole('button', { name: 'Refresh' }),
      ).toBeInTheDocument()
    })
  })
})
