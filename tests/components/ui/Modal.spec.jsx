import { render, screen, fireEvent } from '@testing-library/react'
import { Modal } from '../../../src/components/ui/Modal'

describe('Modal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    title: 'Test Modal',
    children: <div data-testid="modal-content">Modal body</div>,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Portal mounting', () => {
    it('renders into #modal-root (not #root)', () => {
      render(<Modal {...defaultProps} />)
      const modalRoot = document.getElementById('modal-root')
      const root = document.getElementById('root')
      expect(modalRoot.children.length).toBe(1)
      expect(root.children.length).toBe(0)
    })

    it('renders nothing when isOpen is false', () => {
      render(<Modal {...defaultProps} isOpen={false} />)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(document.getElementById('modal-root').children.length).toBe(0)
    })
  })

  describe('Keyboard interactions', () => {
    it('calls onClose when Escape key is pressed', () => {
      render(<Modal {...defaultProps} />)
      fireEvent.keyDown(document, { key: 'Escape' })
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
    })

    it('does not call onClose on Escape when closeOnEscape={false}', () => {
      render(<Modal {...defaultProps} closeOnEscape={false} />)
      fireEvent.keyDown(document, { key: 'Escape' })
      expect(defaultProps.onClose).not.toHaveBeenCalled()
    })

    it('does not call onClose on non-Escape keys', () => {
      render(<Modal {...defaultProps} />)
      fireEvent.keyDown(document, { key: 'Enter' })
      fireEvent.keyDown(document, { key: 'Tab' })
      expect(defaultProps.onClose).not.toHaveBeenCalled()
    })
  })

  describe('Visibility controls', () => {
    it('calls onClose on backdrop click', () => {
      render(<Modal {...defaultProps} />)
      fireEvent.click(screen.getByTestId('modal-backdrop'))
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
    })

    it('does not call onClose on backdrop click when closeOnBackdrop={false}', () => {
      render(<Modal {...defaultProps} closeOnBackdrop={false} />)
      fireEvent.click(screen.getByTestId('modal-backdrop'))
      expect(defaultProps.onClose).not.toHaveBeenCalled()
    })

    it('does not call onClose when dialog body is clicked', () => {
      render(<Modal {...defaultProps} />)
      fireEvent.click(screen.getByRole('dialog'))
      expect(defaultProps.onClose).not.toHaveBeenCalled()
    })

    it('renders children content', () => {
      render(<Modal {...defaultProps} />)
      expect(screen.getByText('Modal body')).toBeInTheDocument()
      expect(screen.getByTestId('modal-content')).toBeInTheDocument()
    })

    it('renders title', () => {
      render(<Modal {...defaultProps} />)
      expect(screen.getByText('Test Modal')).toBeInTheDocument()
    })

    it('calls onClose when close button is clicked', () => {
      render(<Modal {...defaultProps} />)
      fireEvent.click(screen.getByLabelText('Close modal'))
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1)
    })
  })
})
