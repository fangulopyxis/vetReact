import { PageSkeleton } from '../../components/ui'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppointmentsByDate } from '../../features/appointments/hooks'
import { formatDateTime } from '../../shared/lib'
import styles from './AppointmentsPage.module.css'

const toISODate = (date) => new Date(date).toISOString().slice(0, 10)

export const AppointmentsPage = () => {
  const [date, setDate] = useState(() => toISODate(new Date()))
  const { appointments, loading, error, refetch } = useAppointmentsByDate(date)

  return (
    <PageSkeleton
      title="Appointments"
      description="View and manage appointment schedules."
    >
      <section className={styles.page} aria-busy={loading}>
        <div className={styles.toolbar}>
          <div className={styles.field}>
            <label htmlFor="appt-date" className={styles.label}>
              Select date
            </label>
            <input
              id="appt-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={styles.dateInput}
              aria-label="Select appointment date"
            />
          </div>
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

        {error && (
          <p className={styles.error} role="alert">
            {error.message || 'Failed to load appointments.'}
          </p>
        )}

        {loading ? (
          <p className={styles.loading} data-testid="loading">
            Loading appointments...
          </p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Date & Time</th>
                  <th className={styles.th}>Reason</th>
                  <th className={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr>
                    <td className={styles.empty} colSpan={3}>
                      No appointments for this date.
                    </td>
                  </tr>
                ) : (
                  appointments.map((appt) => (
                    <tr key={appt.id} className={styles.row}>
                      <td className={styles.td}>
                        {formatDateTime(appt.dateTime) || '—'}
                      </td>
                      <td className={styles.td}>
                        {appt.reason || 'No reason provided'}
                      </td>
                      <td className={styles.td}>
                        <span className={styles.status}>{appt.status}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </PageSkeleton>
  )
}

export default AppointmentsPage
