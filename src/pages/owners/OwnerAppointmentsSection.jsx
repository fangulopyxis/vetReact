import { use } from 'react'
import { getPetsPromise, getAppointmentsPromise } from './promiseCache'
import styles from './OwnerProfilePage.module.css'

const formatDate = (iso) => {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const statusClass = (status) => {
  switch (status) {
    case 'completed':
      return styles.statusCompleted
    case 'scheduled':
      return styles.statusScheduled
    case 'cancelled':
      return styles.statusCancelled
    case 'no-show':
      return styles.statusNoShow
    default:
      return styles.statusDefault
  }
}

export const OwnerAppointmentsSection = ({ ownerId }) => {
  const petsResponse = use(getPetsPromise())
  const apptsResponse = use(getAppointmentsPromise())

  const allPets = petsResponse.data.data
  const ownerPetIds = new Set(
    allPets.filter((p) => p.ownerId === ownerId).map((p) => p.id),
  )
  const petNameMap = new Map(allPets.map((p) => [p.id, p.name]))

  const appointments = apptsResponse.data.data
    .filter((appt) => ownerPetIds.has(appt.petId))
    .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime))

  if (appointments.length === 0) {
    return <p className={styles.empty}>No appointment history.</p>
  }

  return (
    <div className={styles.appointmentList}>
      {appointments.map((appt) => (
        <div key={appt.id} className={styles.appointmentRow}>
          <div className={styles.appointmentDate}>
            {formatDate(appt.dateTime)}
          </div>
          <div className={styles.appointmentInfo}>
            <span className={styles.appointmentPet}>
              {petNameMap.get(appt.petId) || appt.petId}
            </span>
            <span className={styles.appointmentReason}>{appt.reason}</span>
          </div>
          <div className={styles.appointmentMeta}>
            <span
              className={`${styles.statusBadge} ${statusClass(appt.status)}`}
            >
              {appt.status}
            </span>
            <span className={styles.appointmentDuration}>
              {appt.durationMinutes}min
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default OwnerAppointmentsSection
