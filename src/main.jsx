import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, SessionProvider, AuthProvider } from './app/providers'
import AppRouter from './app/routes/AppRouter'
import { seedAll } from './shared/api/seedData'
import './index.css'

seedAll()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <SessionProvider>
          <AuthProvider>
            <AppRouter />
          </AuthProvider>
        </SessionProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
