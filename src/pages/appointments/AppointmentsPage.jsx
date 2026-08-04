import { PageSkeleton } from '../../components/ui'
import { Link } from 'react-router-dom'
import { useAllAppointments } from '../../features/appointments/hooks'
import { AppointmentList } from '../../features/appointments/components'
import styles from './AppointmentsPage.module.css'

export const AppointmentsPage = () => {
  const { data: appointments, loading, error, refetch } = useAllAppointments()

  return (
    <PageSkeleton
      title="Appointments"
      description="View and manage appointment schedules."
    >
      <section className={styles.page} aria-busy={loading}>
        <div className={styles.toolbar}>
          <Link to="/scheduling" className={styles.scheduleLink}>
            View Schedule Grid →
          </Link>
          <button
            type="button"
            className={styles.refreshBtn}
            onClick={refetch}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        <AppointmentList
          appointments={appointments}
          loading={loading}
          error={error}
          onRefresh={refetch}
        />
      </section>
    </PageSkeleton>
  )
}

export default AppointmentsPage
