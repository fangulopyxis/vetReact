import { lazy } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ReportsPage from '../../../src/pages/reports/ReportsPage'
import { ReportsFallback } from '../../../src/pages/reports/ReportsFallback'
import { seedAll } from '../../../src/shared/api/seedData'
import ApiClient from '../../../src/shared/api/client'

const LazyReports = lazy(() => import('../../../src/pages/reports/ReportsPage'))

const renderInRouter = (ui, initialEntries = ['/reports']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="reports" element={ui} />
      </Routes>
    </MemoryRouter>,
  )

describe('ReportsPage', () => {
  beforeEach(() => {
    ApiClient.resetMockStore()
    ApiClient.setDelay(0)
    seedAll()
  })

  describe('lazy import', () => {
    it('produces a React lazy component', () => {
      expect(LazyReports.$$typeof).toBe(Symbol.for('react.lazy'))
    })
  })

  describe('page rendering', () => {
    it('renders the page title', async () => {
      renderInRouter(<ReportsPage />)
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
      expect(screen.getByText('Medical Records Reports')).toBeInTheDocument()
    })

    it('renders the description', async () => {
      renderInRouter(<ReportsPage />)
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
      expect(
        screen.getByText(/patient medical histories/i),
      ).toBeInTheDocument()
    })

    it('shows loading text initially', () => {
      renderInRouter(<ReportsPage />)
      expect(screen.getByTestId('loading')).toBeInTheDocument()
    })

    it('shows records after load', async () => {
      renderInRouter(<ReportsPage />)
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
      const rows = screen.getAllByRole('row')
      expect(rows.length).toBeGreaterThan(1)
    })

    it('shows record count', async () => {
      renderInRouter(<ReportsPage />)
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
      expect(screen.getByText(/records?$/)).toBeInTheDocument()
    })

    it('refresh button exists', async () => {
      renderInRouter(<ReportsPage />)
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
      expect(screen.getByText('Refresh')).toBeInTheDocument()
    })
  })

  describe('skeleton fallback', () => {
    it('renders skeleton bone elements', () => {
      render(<ReportsFallback />)
      const bones = document.querySelectorAll('[class*="skeleton"]')
      expect(bones.length).toBeGreaterThan(0)
    })

    it('renders 6 card placeholders', () => {
      render(<ReportsFallback />)
      const cards = document.querySelectorAll(
        '[class*="card"]:not([class*="cardIcon"]):not([class*="cardTitle"]):not([class*="cardValue"]):not([class*="cardBar"])',
      )
      expect(cards.length).toBe(6)
    })
  })
})
