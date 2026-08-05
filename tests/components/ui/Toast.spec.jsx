import { render, screen, fireEvent } from '@testing-library/react'
import { ToastProvider } from '../../../src/components/ui/ToastProvider'
import { useToast } from '../../../src/components/ui/ToastContext'

// Helper component that uses the toast hook
const ToastTrigger = () => {
  const toast = useToast()
  return (
    <div>
      <button onClick={() => toast.success('Success!')}>Success</button>
      <button onClick={() => toast.error('Error!')}>Error</button>
      <button onClick={() => toast.info('Info!')}>Info</button>
      <button onClick={() => toast.warning('Warning!')}>Warning</button>
      <button onClick={() => toast.success('Persistent', { duration: 0 })}>
        Persistent
      </button>
    </div>
  )
}

// Spy component that exposes the toast API via testid
const ToastSpy = ({ onApi }) => {
  const toast = useToast()
  // Call the callback to expose the API to the test
  if (onApi) onApi(toast)
  return null
}

describe('Toast', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Portal mounting', () => {
    it('renders into #toast-root', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Success'))
      const toastRoot = document.getElementById('toast-root')
      expect(toastRoot.children.length).toBe(1)
    })

    it('renders nothing when no toasts', () => {
      render(
        <ToastProvider>
          <div>No toasts</div>
        </ToastProvider>,
      )
      const toastRoot = document.getElementById('toast-root')
      expect(toastRoot.children.length).toBe(0)
    })
  })

  describe('Toast display', () => {
    it('shows toast with correct message', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Info'))
      expect(screen.getByText('Info!')).toBeInTheDocument()
    })

    it('shows toast with success type', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Success'))
      expect(screen.getByText('Success!')).toBeInTheDocument()
      expect(screen.getByRole('status')).toBeInTheDocument()
    })

    it('shows toast with error type using alert role', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Error'))
      expect(screen.getByText('Error!')).toBeInTheDocument()
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })

    it('manual dismiss via close button', async () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Info'))
      expect(screen.getByText('Info!')).toBeInTheDocument()
      fireEvent.click(screen.getByLabelText('Dismiss notification'))
      // Wait for the exit animation to complete
      await new Promise((r) => setTimeout(r, 200))
      expect(screen.queryByText('Info!')).not.toBeInTheDocument()
    })
  })

  describe('Keyboard interactions', () => {
    it('Escape dismisses the most recent toast', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Success'))
      fireEvent.click(screen.getByText('Error'))
      expect(screen.getByText('Success!')).toBeInTheDocument()
      expect(screen.getByText('Error!')).toBeInTheDocument()
      fireEvent.keyDown(document, { key: 'Escape' })
      expect(screen.queryByText('Error!')).not.toBeInTheDocument()
      expect(screen.getByText('Success!')).toBeInTheDocument()
    })
  })

  describe('Context', () => {
    it('useToast returns toast function with methods', () => {
      let toastApi = null
      render(
        <ToastProvider>
          <ToastSpy
            onApi={(api) => {
              toastApi = api
            }}
          />
        </ToastProvider>,
      )
      expect(typeof toastApi.success).toBe('function')
      expect(typeof toastApi.error).toBe('function')
      expect(typeof toastApi.info).toBe('function')
      expect(typeof toastApi.warning).toBe('function')
      expect(typeof toastApi.dismiss).toBe('function')
    })

    it('throws when useToast is used outside ToastProvider', () => {
      const Spy = () => {
        useToast()
        return null
      }
      // Suppress console.error for expected error
      const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
      expect(() => render(<Spy />)).toThrow(
        'useToast must be used within a ToastProvider',
      )
      spy.mockRestore()
    })

    it('multiple toasts stack correctly', () => {
      render(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      )
      fireEvent.click(screen.getByText('Success'))
      fireEvent.click(screen.getByText('Error'))
      fireEvent.click(screen.getByText('Info'))
      const toastRoot = document.getElementById('toast-root')
      expect(
        toastRoot.querySelectorAll('[role="status"], [role="alert"]').length,
      ).toBe(3)
    })
  })
})
