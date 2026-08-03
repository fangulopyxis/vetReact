import { render, screen } from '@testing-library/react'
import { SessionProvider, useSession } from '../../../src/app/providers'

const ConsumingComponent = () => {
  const { staff, isAuthenticated } = useSession()
  return (
    <div>
      <span data-testid="name">{staff.name}</span>
      <span data-testid="role">{staff.role}</span>
      <span data-testid="email">{staff.email}</span>
      <span data-testid="auth">{String(isAuthenticated)}</span>
    </div>
  )
}

describe('SessionProvider', () => {
  it('provides staff data to children', () => {
    render(
      <SessionProvider>
        <ConsumingComponent />
      </SessionProvider>,
    )
    expect(screen.getByTestId('name')).toHaveTextContent('Dr. Admin')
    expect(screen.getByTestId('role')).toHaveTextContent('admin')
    expect(screen.getByTestId('email')).toHaveTextContent('admin@vetlab.com')
    expect(screen.getByTestId('auth')).toHaveTextContent('true')
  })

  it('throws when useSession is used outside provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ConsumingComponent />)).toThrow(
      /useSession must be used within a <SessionProvider>/,
    )
    spy.mockRestore()
  })

  it('returns a stable reference across re-renders', () => {
    const refs = []

    const Tracker = () => {
      const ctx = useSession()
      refs.push(ctx)
      return null
    }

    const { rerender } = render(
      <SessionProvider>
        <Tracker />
      </SessionProvider>,
    )

    rerender(
      <SessionProvider>
        <Tracker />
      </SessionProvider>,
    )

    expect(refs).toHaveLength(2)
    expect(refs[0]).toBe(refs[1])
  })
})
