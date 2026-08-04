import { Routes, Route } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'
import { PublicOnly } from './RequireAuth'
import { ErrorBoundary } from '../../components/ui'
import { HomePage } from '../../pages/home'
import { LoginPage } from '../../pages/auth'
import { AppointmentsPage } from '../../pages/appointments'
import { PetsPage } from '../../pages/pets'
import { OwnersPage } from '../../pages/owners'
import { VetsPage } from '../../pages/vets'
import { VetDetailPage } from '../../pages/vets/VetDetailPage'
import { ServicesPage } from '../../pages/services'
import { MedicalRecordsPage } from '../../pages/medical-records'
import { OwnerRegistrationPage } from '../../pages/owners'
import { SchedulingPage } from '../../pages/scheduling'

export const AppRouter = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="appointments/:id" element={<AppointmentsPage />} />
        <Route path="pets" element={<PetsPage />} />
        <Route path="pets/:id" element={<PetsPage />} />
        <Route path="owners" element={<ErrorBoundary><OwnersPage /></ErrorBoundary>} />
        <Route path="owners/new" element={<ErrorBoundary><OwnerRegistrationPage /></ErrorBoundary>} />
        <Route path="vets" element={<VetsPage />} />
        <Route path="vets/:id" element={<VetDetailPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="medical-records" element={<MedicalRecordsPage />} />
        <Route path="scheduling" element={<SchedulingPage />} />
      </Route>

      <Route element={<PublicOnly />}>
        <Route path="/auth/login" element={<LoginPage />} />
      </Route>

      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

export default AppRouter
