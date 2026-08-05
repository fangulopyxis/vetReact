import { render, screen, fireEvent } from '@testing-library/react'
import { ErrorBoundary } from '../../../src/components/ui/ErrorBoundary'

// Component that throws on render when shouldThrow is true
const Bomb = ({ shouldThrow = false, message = 'Test error' }) => {
  if (shouldThrow) throw new Error(message)
  return <div>Child content</div>
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    console.error.mockRestore()
  })

  describe('rendering', () => {
    it('renders children when no error', () => {
      render(
        <ErrorBoundary>
          <Bomb shouldThrow={false} />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Child content')).toBeInTheDocument()
    })

    it('renders default fallback when child throws', () => {
      render(
        <ErrorBoundary>
          <Bomb shouldThrow={true} />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Something went wrong')).toBeInTheDocument()
      expect(screen.queryByText('Child content')).not.toBeInTheDocument()
    })

    it('renders custom fallback when provided', () => {
      render(
        <ErrorBoundary fallback={<div>Custom error UI</div>}>
          <Bomb shouldThrow={true} />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Custom error UI')).toBeInTheDocument()
      expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument()
    })
  })

  describe('error display', () => {
    it('displays error message in fallback', () => {
      render(
        <ErrorBoundary>
          <Bomb shouldThrow={true} message="Specific error details" />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Specific error details')).toBeInTheDocument()
    })

    it('displays generic message when error has no message', () => {
      const ThrowNoMessage = () => {
        throw new Error()
      }
      render(
        <ErrorBoundary>
          <ThrowNoMessage />
        </ErrorBoundary>,
      )
      expect(
        screen.getByText('An unexpected error occurred.'),
      ).toBeInTheDocument()
    })
  })

  describe('recovery', () => {
    it('resets and re-renders children on retry', () => {
      render(
        <ErrorBoundary>
          <Bomb shouldThrow={true} />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Something went wrong')).toBeInTheDocument()

      const retryButton = screen.getByText('Try Again')
      expect(retryButton).toBeInTheDocument()
      fireEvent.click(retryButton)
      // After reset, state clears but Bomb still throws, so fallback stays
      expect(screen.getByText('Something went wrong')).toBeInTheDocument()
    })

    it('recovers when child stops throwing after reset', () => {
      let shouldThrow = true
      const RecoverableBomb = () => {
        if (shouldThrow) throw new Error('Recoverable error')
        return <div>Recovered!</div>
      }

      render(
        <ErrorBoundary>
          <RecoverableBomb />
        </ErrorBoundary>,
      )
      expect(screen.getByText('Something went wrong')).toBeInTheDocument()

      // Stop the bomb from throwing
      shouldThrow = false

      // Click retry to reset the boundary
      fireEvent.click(screen.getByText('Try Again'))

      expect(screen.getByText('Recovered!')).toBeInTheDocument()
    })
  })

  describe('error logging', () => {
    it('calls onError callback when error occurs', () => {
      const onError = jest.fn()
      render(
        <ErrorBoundary onError={onError}>
          <Bomb shouldThrow={true} message="Logged error" />
        </ErrorBoundary>,
      )
      expect(onError).toHaveBeenCalledTimes(1)
      expect(onError).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'Logged error' }),
        expect.objectContaining({ componentStack: expect.any(String) }),
      )
    })

    it('logs to console.error by default', () => {
      render(
        <ErrorBoundary>
          <Bomb shouldThrow={true} />
        </ErrorBoundary>,
      )
      expect(console.error).toHaveBeenCalled()
    })
  })
})
