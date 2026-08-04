import { Link } from 'react-router-dom'
import { useOwners } from '../../features/owners/hooks'
import { Button } from '../../components/ui'
import { formatDate } from '../../shared/lib'
import styles from './OwnersPage.module.css'
import { useState } from 'react'

const OwnerRow = ({ owner }) => (
  <tr className={styles.row}>
    <td className={styles.cell}>
      {owner.firstName} {owner.lastName}
    </td>
    <td className={styles.cell}>{owner.email}</td>
    <td className={styles.cell}>{owner.phone}</td>
    <td className={styles.cell}>{owner.address?.city || ''}</td>
    <td className={styles.cell}>{formatDate(owner.createdAt) || '—'}</td>
    <td className={styles.cell}>
      <Button variant="outline" size="sm">
        View
      </Button>
    </td>
  </tr>
)

export const OwnersPage = () => {
  const { owners, loading, error, refetch } = useOwners()

  const [shouldThrow, setShouldThrow] = useState(false)
  if (shouldThrow) throw new Error('Test error from OwnersPage')

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Owners</h1>
          <p className={styles.description}>Manage client owner information.</p>
        </div>
        <Button as="span" variant="primary">
          <Link to="/owners/new" className={styles.link}>
            Add Owner
          </Link>
        </Button>
      </div>

      {error && (
        <p className={styles.error}>
          {error.message || 'Failed to load owners.'}
        </p>
      )}

      {loading ? (
        <p className={styles.loading}>Loading owners...</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Name</th>
                <th className={styles.th}>Email</th>
                <th className={styles.th}>Phone</th>
                <th className={styles.th}>City</th>
                <th className={styles.th}>Created</th>
                <th className={styles.th} />
              </tr>
            </thead>
            <tbody>
              {owners.length === 0 ? (
                <tr>
                  <td className={styles.empty} colSpan={6}>
                    No owners found.
                  </td>
                </tr>
              ) : (
                owners.map((owner) => <OwnerRow key={owner.id} owner={owner} />)
              )}
            </tbody>
          </table>
        </div>
      )}

      <p>
        <button
          className={styles.refreshBtn}
          onClick={refetch}
          disabled={loading}
        >
          Refresh
        </button>        
      </p>
      <button className={styles.refreshBtn} onClick={() => setShouldThrow(true)}>Error button</button>
    </section>
  )
}

export default OwnersPage
