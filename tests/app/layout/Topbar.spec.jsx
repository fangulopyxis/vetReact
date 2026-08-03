import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider, SessionProvider } from '../../../src/app/providers'
import { Topbar } from '../../../src/app/layout/Topbar'

const renderTopbar = () =>
  render(
    <ThemeProvider>
      <SessionProvider>
        <Topbar />
      </SessionProvider>
    </ThemeProvider>,
  )

describe('Topbar', () => {
  beforeEach(() => {
    localStorage.setItem('vetlab-theme', 'light')
    document.documentElement.classList.remove('dark')
  })

  afterEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('renders staff name', () => {
    renderTopbar()
    expect(screen.getByText('Dr. Admin')).toBeInTheDocument()
  })

  it('renders staff role', () => {
    renderTopbar()
    expect(screen.getByText('admin')).toBeInTheDocument()
  })

  it('renders theme toggle button', () => {
    renderTopbar()
    expect(
      screen.getByRole('button', { name: /switch to.*mode/i }),
    ).toBeInTheDocument()
  })

  it('shows moon emoji in light mode', () => {
    renderTopbar()
    const btn = screen.getByRole('button', { name: /switch to.*mode/i })
    expect(btn).toHaveTextContent('🌙')
  })

  it('toggles theme when button is clicked', () => {
    renderTopbar()
    const btn = screen.getByRole('button', { name: /switch to.*mode/i })
    fireEvent.click(btn)
    expect(btn).toHaveTextContent('☀️')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('renders avatar with first letter of name', () => {
    renderTopbar()
    expect(screen.getByText('D')).toBeInTheDocument()
  })
})
