import { render, screen, fireEvent } from '@testing-library/react'
import { BookingPanel } from '../../../src/features/scheduling/components/BookingPanel'

describe('BookingPanel', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    title: 'Book Appointment',
    children: <div data-testid="panel-content">Form content</div>,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders when isOpen is true', () => {
    render(<BookingPanel {...defaultProps} />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Book Appointment')).toBeInTheDocument()
    expect(screen.getByTestId('panel-content')).toBeInTheDocument()
  })

  it('does not render when isOpen is false', () => {
    render(<BookingPanel {...defaultProps} isOpen={false} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    render(<BookingPanel {...defaultProps} />)
    fireEvent.click(screen.getByLabelText('Close panel'))
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when backdrop is clicked', () => {
    render(<BookingPanel {...defaultProps} />)
    fireEvent.click(screen.getByTestId('booking-backdrop'))
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
  })

  it('does not call onClose when panel body is clicked', () => {
    render(<BookingPanel {...defaultProps} />)
    fireEvent.click(screen.getByRole('dialog'))
    expect(defaultProps.onClose).not.toHaveBeenCalled()
  })

  it('calls onClose when Escape key is pressed', () => {
    render(<BookingPanel {...defaultProps} />)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
  })

  it('renders children content', () => {
    render(<BookingPanel {...defaultProps} />)
    expect(screen.getByText('Form content')).toBeInTheDocument()
  })
})
