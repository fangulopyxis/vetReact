import { PageSkeleton } from '../../components/ui'
import { Link } from 'react-router-dom'
import { useVets } from '../../features/vets/hooks'
import styles from './VetsPage.module.css'

export const VetsPage = () => {
  const { data: vets, loading, error } = useVets()

  return (
    <PageSkeleton
      title="Veterinarians"
      description="Manage veterinarian staff profiles."
    >
      <section className={styles.page} aria-busy={loading}>
        {error && (
          <p className={styles.error} role="alert">
            {error.message || 'Failed to load veterinarians.'}
          </p>
        )}

        {loading ? (
          <p className={styles.loading} data-testid="loading">
            Loading veterinarians...
          </p>
        ) : (
          <div className={styles.grid}>
            {vets.length === 0 ? (
              <p className={styles.empty}>No veterinarians found.</p>
            ) : (
              vets.map((vet) => (
                <Link
                  key={vet.id}
                  to={`/vets/${vet.id}`}
                  className={styles.card}
                >
                  <div className={styles.cardHeader}>
                    <span className={styles.avatar}>
                      {vet.firstName?.[0]}
                      {vet.lastName?.[0]}
                    </span>
                    <div>
                      <h3 className={styles.name}>
                        Dr. {vet.firstName} {vet.lastName}
                      </h3>
                      <span className={styles.specialization}>
                        {vet.specialization}
                      </span>
                    </div>
                  </div>
                  <div className={styles.cardBody}>
                    <p className={styles.detail}>{vet.email}</p>
                    <p className={styles.detail}>{vet.phone}</p>
                    <p className={styles.detail}>
                      License: {vet.licenseNumber}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </section>
    </PageSkeleton>
  )
}

export default VetsPage
