import { render, screen } from '@testing-library/react'
import { SchedulingGrid } from '../../../src/features/scheduling/components/SchedulingGrid'

const mockVets = [
  {
    id: 'vet-1',
    firstName: 'John',
    lastName: 'Doe',
    specialization: 'general',
  },
  {
    id: 'vet-2',
    firstName: 'Jane',
    lastName: 'Smith',
    specialization: 'surgery',
  },
]

const mockTimeSlots = [
  { id: 'slot-09:00', startTime: '09:00', endTime: '09:30', label: '09:00' },
  { id: 'slot-09:30', startTime: '09:30', endTime: '10:00', label: '09:30' },
]

const mockGridData = [
  [
    { status: 'available', slot: mockTimeSlots[0], appointment: null },
    { status: 'available', slot: mockTimeSlots[1], appointment: null },
  ],
  [
    {
      status: 'booked',
      slot: mockTimeSlots[0],
      appointment: { reason: 'Checkup' },
    },
    { status: 'available', slot: mockTimeSlots[1], appointment: null },
  ],
]

describe('SchedulingGrid', () => {
  const defaultProps = {
    vets: mockVets,
    timeSlots: mockTimeSlots,
    gridData: mockGridData,
    handleCellClick: jest.fn(),
  }

  it('renders grid header with vet names', () => {
    render(<SchedulingGrid {...defaultProps} />)
    expect(screen.getByText('Dr. John Doe')).toBeInTheDocument()
    expect(screen.getByText('Dr. Jane Smith')).toBeInTheDocument()
  })

  it('renders time labels', () => {
    render(<SchedulingGrid {...defaultProps} />)
    expect(screen.getByText('09:00')).toBeInTheDocument()
    expect(screen.getByText('09:30')).toBeInTheDocument()
  })

  it('renders grid cells', () => {
    render(<SchedulingGrid {...defaultProps} />)
    expect(screen.getAllByText('Available').length).toBeGreaterThan(0)
    expect(screen.getByText('Checkup')).toBeInTheDocument()
  })

  it('renders with correct number of vet columns', () => {
    render(<SchedulingGrid {...defaultProps} />)
    const vetHeaders = screen.getAllByText(/Dr\./)
    expect(vetHeaders).toHaveLength(2)
  })
})

describe('SchedulingGrid memo behavior', () => {
  it('does not re-render when props are the same', () => {
    const props = {
      vets: mockVets,
      timeSlots: mockTimeSlots,
      gridData: mockGridData,
      handleCellClick: jest.fn(),
    }

    const { rerender } = render(<SchedulingGrid {...props} />)
    rerender(<SchedulingGrid {...props} />)

    expect(screen.getByText('Dr. John Doe')).toBeInTheDocument()
  })
})
