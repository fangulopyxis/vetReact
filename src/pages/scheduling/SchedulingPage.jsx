import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { PageSkeleton } from '../../components/ui'
import { useSchedulingGrid } from '../../features/scheduling/hooks'
import { SchedulingGrid } from '../../features/scheduling/components'
import { BookingPanel } from '../../features/scheduling/components/BookingPanel'
import { BookingForm } from '../../features/scheduling/components/BookingForm'
import styles from './SchedulingPage.module.css'

const toISODate = (date) => new Date(date).toISOString().slice(0, 10)

export const SchedulingPage = () => {
  const [date, setDate] = useState(() => toISODate(new Date()))
  const [selectedCell, setSelectedCell] = useState(null)
  const { vets, timeSlots, gridData, loading, error, refetch } =
    useSchedulingGrid(date)

  const handleCellClick = useCallback(
    (vetId, slotId) => {
      const vet = vets.find((v) => v.id === vetId)
      const slot = timeSlots.find((s) => s.id === slotId)
      if (vet && slot) {
        setSelectedCell({
          vetId,
          vetName: `${vet.firstName} ${vet.lastName}`,
          slot,
        })
      }
    },
    [vets, timeSlots],
  )

  const handleClosePanel = useCallback(() => {
    setSelectedCell(null)
  }, [])

  const handleBookingSuccess = useCallback(() => {
    setSelectedCell(null)
    refetch()
  }, [refetch])

  const panelTitle = selectedCell
    ? `Book Appointment — Dr. ${selectedCell.vetName}`
    : 'Book Appointment'

  return (
    <PageSkeleton
      title="Scheduling Grid"
      description="View and manage veterinarian schedules."
    >
      <section className={styles.page} aria-busy={loading}>
        <div className={styles.toolbar}>
          <Link to="/appointments" className={styles.backLink}>
            ← Back to Appointments
          </Link>
          <div className={styles.controls}>
            <div className={styles.field}>
              <label htmlFor="schedule-date" className={styles.label}>
                Select date
              </label>
              <input
                id="schedule-date"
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
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error.message || 'Failed to load schedule.'}
          </p>
        )}

        {loading ? (
          <p className={styles.loading} data-testid="loading">
            Loading schedule...
          </p>
        ) : (
          <SchedulingGrid
            vets={vets}
            timeSlots={timeSlots}
            gridData={gridData}
            onCellClick={handleCellClick}
          />
        )}
      </section>

      <BookingPanel
        isOpen={!!selectedCell}
        onClose={handleClosePanel}
        title={panelTitle}
      >
        {selectedCell && (
          <BookingForm
            vetId={selectedCell.vetId}
            vetName={selectedCell.vetName}
            slot={selectedCell.slot}
            date={date}
            onSuccess={handleBookingSuccess}
            onCancel={handleClosePanel}
          />
        )}
      </BookingPanel>
    </PageSkeleton>
  )
}

export default SchedulingPage
