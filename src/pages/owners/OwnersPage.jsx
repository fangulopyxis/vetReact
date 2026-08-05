import { Link } from 'react-router-dom'
import { useOwnerSearch } from '../../features/owners/hooks'
import { Button } from '../../components/ui'
import { formatDate } from '../../shared/lib'
import styles from './OwnersPage.module.css'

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
      <Button as="span" variant="outline" size="sm">
        <Link to={`/owners/${owner.id}`} className={styles.link}>
          View
        </Link>
      </Button>
    </td>
  </tr>
)

export const OwnersPage = ({ count = 10000 } = {}) => {
  const { query, results, total, isPending, handleSearch } =
    useOwnerSearch(count)

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Owners</h1>
          <p className={styles.description}>Manage client owner information.</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.searchWrapper}>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search owners..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              aria-label="Search owners"
            />
            {isPending && (
              <span
                className={styles.pending}
                data-testid="pending"
                role="status"
              >
                Searching…
              </span>
            )}
          </div>
          <span className={styles.resultsCount}>
            Showing {results.length.toLocaleString()} of{' '}
            {total.toLocaleString()} owners
          </span>
          <Button as="span" variant="primary">
            <Link to="/owners/new" className={styles.link}>
              Add Owner
            </Link>
          </Button>
        </div>
      </div>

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
            {results.length === 0 ? (
              <tr>
                <td className={styles.empty} colSpan={6}>
                  No owners found.
                </td>
              </tr>
            ) : (
              results.map((owner) => <OwnerRow key={owner.id} owner={owner} />)
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default OwnersPage
