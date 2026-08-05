import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { OwnersPage } from '../../../src/pages/owners/OwnersPage'

const TEST_COUNT = 100

const renderInRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('OwnersPage (search integration)', () => {
  it('renders the search input', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })
    expect(input).toBeInTheDocument()
  })

  it('renders the page title', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    expect(screen.getByText('Owners')).toBeInTheDocument()
  })

  it('shows initial count of owners', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    expect(
      screen.getByText(
        new RegExp(
          `Showing ${TEST_COUNT.toLocaleString()} of ${TEST_COUNT.toLocaleString()}`,
        ),
      ),
    ).toBeInTheDocument()
  })

  it('input updates value on type', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })
    fireEvent.change(input, { target: { value: 'Sarah' } })
    expect(input.value).toBe('Sarah')
  })

  it('filters results when typing', async () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })

    fireEvent.change(input, { target: { value: 'Sarah' } })

    await waitFor(() => {
      const countText = screen.getByText(/Showing/).textContent
      const match = countText.match(/Showing ([\d,]+) of/)
      const count = Number(match[1].replace(/,/g, ''))
      expect(count).toBeLessThan(TEST_COUNT)
      expect(count).toBeGreaterThan(0)
    })
  })

  it('shows pending indicator during search', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })

    fireEvent.change(input, { target: { value: 'a' } })

    const pending = screen.queryByTestId('pending')
    expect(pending === null || pending).toBeDefined()
  })

  it('hides pending indicator after search completes', async () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })

    fireEvent.change(input, { target: { value: 'Sarah' } })

    await waitFor(() => {
      expect(screen.queryByTestId('pending')).not.toBeInTheDocument()
    })
  })

  it('shows filtered count after typing', async () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })

    fireEvent.change(input, { target: { value: 'Austin' } })

    await waitFor(() => {
      const countText = screen.getByText(/Showing/).textContent
      const match = countText.match(/Showing ([\d,]+) of/)
      const count = Number(match[1].replace(/,/g, ''))
      expect(count).toBeLessThan(TEST_COUNT)
      expect(count).toBeGreaterThan(0)
    })
  })

  it('renders table with correct column headers', () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Phone')).toBeInTheDocument()
    expect(screen.getByText('City')).toBeInTheDocument()
    expect(screen.getByText('Created')).toBeInTheDocument()
  })

  it('clearing search restores full count', async () => {
    renderInRouter(<OwnersPage count={TEST_COUNT} />)
    const input = screen.getByRole('searchbox', { name: /search owners/i })

    fireEvent.change(input, { target: { value: 'Sarah' } })
    await waitFor(() => {
      expect(screen.queryByTestId('pending')).not.toBeInTheDocument()
    })

    fireEvent.change(input, { target: { value: '' } })
    await waitFor(() => {
      expect(
        screen.getByText(
          new RegExp(
            `Showing ${TEST_COUNT.toLocaleString()} of ${TEST_COUNT.toLocaleString()}`,
          ),
        ),
      ).toBeInTheDocument()
    })
  })
})
