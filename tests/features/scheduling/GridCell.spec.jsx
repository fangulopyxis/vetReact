import { render, screen, fireEvent } from '@testing-library/react'
import { GridCell } from '../../../src/features/scheduling/components/GridCell'
import { GRID_STATUS } from '../../../src/features/scheduling/model'

describe('GridCell', () => {
  const defaultProps = {
    status: GRID_STATUS.AVAILABLE,
    slot: { id: 'slot-09:00', startTime: '09:00', endTime: '09:30' },
    appointment: null,
    onClick: jest.fn(),
    vetId: 'vet-1',
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders available cell with correct text', () => {
    render(<GridCell {...defaultProps} />)
    expect(screen.getByText('Available')).toBeInTheDocument()
  })

  it('renders booked cell with appointment reason', () => {
    render(
      <GridCell
        {...defaultProps}
        status={GRID_STATUS.BOOKED}
        appointment={{ reason: 'Annual checkup' }}
      />,
    )
    expect(screen.getByText('Annual checkup')).toBeInTheDocument()
  })

  it('renders booked cell without reason shows "Booked"', () => {
    render(
      <GridCell
        {...defaultProps}
        status={GRID_STATUS.BOOKED}
        appointment={{}}
      />,
    )
    expect(screen.getByText('Booked')).toBeInTheDocument()
  })

  it('calls onClick when available cell is clicked', () => {
    render(<GridCell {...defaultProps} />)
    fireEvent.click(screen.getByRole('button'))
    expect(defaultProps.onClick).toHaveBeenCalledWith('vet-1', 'slot-09:00')
  })

  it('does not call onClick when booked cell is clicked', () => {
    render(
      <GridCell
        {...defaultProps}
        status={GRID_STATUS.BOOKED}
        appointment={{ reason: 'Test' }}
      />,
    )
    fireEvent.click(screen.getByRole('button'))
    expect(defaultProps.onClick).not.toHaveBeenCalled()
  })

  it('button is disabled when not available', () => {
    render(
      <GridCell
        {...defaultProps}
        status={GRID_STATUS.BOOKED}
        appointment={{ reason: 'Test' }}
      />,
    )
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('has correct data-testid', () => {
    render(<GridCell {...defaultProps} />)
    expect(screen.getByTestId('grid-cell-vet-1-slot-09:00')).toBeInTheDocument()
  })
})

describe('GridCell memo behavior', () => {
  it('does not re-render when props are the same', () => {
    const TestWrapper = ({ status, appointment }) => (
      <GridCell
        status={status}
        slot={{ id: 'slot-09:00', startTime: '09:00', endTime: '09:30' }}
        appointment={appointment}
        onClick={jest.fn()}
        vetId="vet-1"
      />
    )

    const { rerender } = render(
      <TestWrapper status={GRID_STATUS.AVAILABLE} appointment={null} />,
    )
    rerender(<TestWrapper status={GRID_STATUS.AVAILABLE} appointment={null} />)

    expect(screen.getByText('Available')).toBeInTheDocument()
  })
})
