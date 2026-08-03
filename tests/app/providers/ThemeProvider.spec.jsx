import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider, useTheme } from '../../../src/app/providers'

const ConsumingComponent = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button data-testid="toggle" onClick={toggleTheme}>
        Toggle
      </button>
    </div>
  )
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('provides theme value to children', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )
    expect(screen.getByTestId('theme')).toHaveTextContent('light')
  })

  it('throws when useTheme is used outside provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ConsumingComponent />)).toThrow(
      /useTheme must be used within a <ThemeProvider>/,
    )
    spy.mockRestore()
  })

  it('toggles theme from light to dark', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )
    expect(screen.getByTestId('theme')).toHaveTextContent('light')

    fireEvent.click(screen.getByTestId('toggle'))
    expect(screen.getByTestId('theme')).toHaveTextContent('dark')
  })

  it('toggles theme from dark back to light', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )

    fireEvent.click(screen.getByTestId('toggle'))
    expect(screen.getByTestId('theme')).toHaveTextContent('dark')

    fireEvent.click(screen.getByTestId('toggle'))
    expect(screen.getByTestId('theme')).toHaveTextContent('light')
  })

  it('persists theme to localStorage', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )

    fireEvent.click(screen.getByTestId('toggle'))
    expect(localStorage.getItem('vetlab-theme')).toBe('dark')

    fireEvent.click(screen.getByTestId('toggle'))
    expect(localStorage.getItem('vetlab-theme')).toBe('light')
  })

  it('adds dark class to html element when dark', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )

    fireEvent.click(screen.getByTestId('toggle'))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('removes dark class from html element when light', () => {
    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )

    fireEvent.click(screen.getByTestId('toggle'))
    fireEvent.click(screen.getByTestId('toggle'))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('restores theme from localStorage on mount', () => {
    localStorage.setItem('vetlab-theme', 'dark')

    render(
      <ThemeProvider>
        <ConsumingComponent />
      </ThemeProvider>,
    )

    expect(screen.getByTestId('theme')).toHaveTextContent('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
