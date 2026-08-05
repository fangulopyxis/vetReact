import { PageSkeleton } from '../../components/ui'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useVets } from '../../features/vets/hooks'
import { useAvailabilityOverview } from '../../features/availability/hooks'
import { SchedulingGrid } from '../../features/scheduling/components'
import styles from './VetDetailPage.module.css'

const toISODate = (date) => new Date(date).toISOString().slice(0, 10)

export const VetDetailPage = () => {
  const { id } = useParams()
  const { data: vets, loading: vetsLoading } = useVets()
  const [date, setDate] = useState(() => toISODate(new Date()))

  const vet = vets.find((v) => v.id === id)
  const { timeSlots, gridData, metrics, loading, error, refetch } =
    useAvailabilityOverview(vet || null, date)

  return (
    <PageSkeleton
      title={vet ? `Dr. ${vet.firstName} ${vet.lastName}` : 'Veterinarian'}
      description={vet ? `${vet.specialization} — ${vet.licenseNumber}` : ''}
    >
      <Link to="/vets" className={styles.backLink}>
        &larr; Back to veterinarians
      </Link>

      {vetsLoading ? (
        <p className={styles.loading} data-testid="loading">
          Loading veterinarian...
        </p>
      ) : !vet ? (
        <p className={styles.error} role="alert">
          Veterinarian not found.
        </p>
      ) : (
        <section className={styles.page} aria-busy={loading}>
          <div className={styles.info} data-testid="info">
            <div className={styles.field}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{vet.email}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Phone</span>
              <span className={styles.value}>{vet.phone}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>Specialization</span>
              <span className={styles.value}>{vet.specialization}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>License</span>
              <span className={styles.value}>{vet.licenseNumber}</span>
            </div>
          </div>

          <div className={styles.availabilitySection}>
            <div className={styles.toolbar}>
              <h2 className={styles.sectionTitle}>Availability</h2>
              <div className={styles.field}>
                <label htmlFor="avail-date" className={styles.label}>
                  Select date
                </label>
                <input
                  id="avail-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={styles.dateInput}
                />
              </div>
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
                {error.message || 'Failed to load availability.'}
              </p>
            )}

            {loading ? (
              <p className={styles.loading} data-testid="loading-slots">
                Loading availability...
              </p>
            ) : (
              <>
                {metrics.total > 0 && (
                  <div className={styles.metrics}>
                    <div className={styles.metric}>
                      <span className={styles.metricValue}>
                        {metrics.total}
                      </span>
                      <span className={styles.metricLabel}>Total Slots</span>
                    </div>
                    <div className={styles.metric}>
                      <span
                        className={`${styles.metricValue} ${styles.metricOccupied}`}
                      >
                        {metrics.occupied}
                      </span>
                      <span className={styles.metricLabel}>Occupied</span>
                    </div>
                    <div className={styles.metric}>
                      <span
                        className={`${styles.metricValue} ${styles.metricAvailable}`}
                      >
                        {metrics.available}
                      </span>
                      <span className={styles.metricLabel}>Available</span>
                    </div>
                    <div className={styles.metric}>
                      <span
                        className={`${styles.metricValue} ${styles.metricPercentage}`}
                      >
                        {metrics.percentage}%
                      </span>
                      <span className={styles.metricLabel}>Availability</span>
                    </div>
                  </div>
                )}

                {metrics.total > 0 && metrics.available === 0 ? (
                  <p className={styles.empty}>
                    No available slots for this date.
                  </p>
                ) : (
                  <SchedulingGrid
                    vets={[vet]}
                    timeSlots={timeSlots}
                    gridData={gridData}
                  />
                )}
              </>
            )}
          </div>
        </section>
      )}
    </PageSkeleton>
  )
}

export default VetDetailPage
