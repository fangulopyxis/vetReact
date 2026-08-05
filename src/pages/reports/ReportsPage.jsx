import { PageSkeleton } from '../../components/ui'
import { useMedicalRecords } from '../../features/medical-records/hooks'
import { formatDate } from '../../shared/lib'
import styles from './ReportsPage.module.css'

const RecordRow = ({ record }) => (
  <tr className={styles.row}>
    <td className={styles.cell}>{formatDate(record.date) || '—'}</td>
    <td className={styles.cell}>{record.description}</td>
    <td className={styles.cell}>{record.diagnosis || '—'}</td>
    <td className={styles.cell}>{record.treatment || '—'}</td>
    <td className={styles.cell}>{record.medications?.join(', ') || '—'}</td>
  </tr>
)

export const ReportsPage = () => {
  const { data: records, loading, error, refetch } = useMedicalRecords()

  return (
    <PageSkeleton
      title="Medical Records Reports"
      description="View patient medical histories and health analytics."
    >
      <section className={styles.page} aria-busy={loading}>
        {error && (
          <p className={styles.error} role="alert">
            {error.message || 'Failed to load medical records.'}
          </p>
        )}

        <div className={styles.toolbar}>
          <span className={styles.resultsCount}>
            {records.length} record{records.length !== 1 ? 's' : ''}
          </span>
          <button
            type="button"
            className={styles.refreshBtn}
            onClick={refetch}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className={styles.loading} data-testid="loading">
            Loading medical records...
          </p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>Date</th>
                  <th className={styles.th}>Description</th>
                  <th className={styles.th}>Diagnosis</th>
                  <th className={styles.th}>Treatment</th>
                  <th className={styles.th}>Medications</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td className={styles.empty} colSpan={5}>
                      No medical records found.
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <RecordRow key={record.id} record={record} />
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

export default ReportsPage
