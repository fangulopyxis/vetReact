import { use, Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PageSkeleton } from '../../components/ui'
import { ErrorBoundary } from '../../components/ui'
import { getOwnerPromise } from './promiseCache'
import OwnerPetsSection from './OwnerPetsSection'
import OwnerAppointmentsSection from './OwnerAppointmentsSection'
import styles from './OwnerProfilePage.module.css'

const PetsSkeleton = () => (
  <div className={styles.skeletonGrid}>
    {[1, 2, 3].map((i) => (
      <div key={i} className={styles.skeletonCard}>
        <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
        <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
        <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
      </div>
    ))}
  </div>
)

const AppointmentsSkeleton = () => (
  <div className={styles.skeletonList}>
    {[1, 2, 3].map((i) => (
      <div key={i} className={styles.skeletonRow}>
        <div className={`${styles.skeleton} ${styles.skeletonDate}`} />
        <div className={`${styles.skeleton} ${styles.skeletonText}`} />
        <div className={`${styles.skeleton} ${styles.skeletonBadge}`} />
      </div>
    ))}
  </div>
)

export const OwnerProfilePage = () => {
  const { id } = useParams()

  return (
    <ErrorBoundary>
      <Suspense
        fallback={
          <PageSkeleton
            title="Loading..."
            description="Fetching owner data..."
          />
        }
      >
        <OwnerProfileContent ownerId={id} />
      </Suspense>
    </ErrorBoundary>
  )
}

const OwnerProfileContent = ({ ownerId }) => {
  const response = use(getOwnerPromise(ownerId))
  const owner = response.data.data

  return (
    <PageSkeleton
      title={`${owner.firstName} ${owner.lastName}`}
      description={owner.email}
    >
      <div className={styles.profileInfo}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Phone</span>
          <span>{owner.phone}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Address</span>
          <span>
            {owner.address.street}, {owner.address.city}, {owner.address.state}{' '}
            {owner.address.zip}
          </span>
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Pets</h2>
        <ErrorBoundary>
          <Suspense fallback={<PetsSkeleton />}>
            <OwnerPetsSection ownerId={ownerId} />
          </Suspense>
        </ErrorBoundary>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Appointment History</h2>
        <ErrorBoundary>
          <Suspense fallback={<AppointmentsSkeleton />}>
            <OwnerAppointmentsSection ownerId={ownerId} />
          </Suspense>
        </ErrorBoundary>
      </section>

      <div className={styles.nav}>
        <Link to="/owners" className={styles.backLink}>
          ← Back to Owners
        </Link>
      </div>
    </PageSkeleton>
  )
}

export default OwnerProfilePage
