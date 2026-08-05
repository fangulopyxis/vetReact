import { appointmentStatuses } from '../model'
import styles from './AppointmentList.module.css'

const STATUS_OPTIONS = ['all', ...appointmentStatuses]

/**
 * Filter controls for the appointment list.
 * Pure component — all state lives in the parent.
 *
 * @param {object} props
 * @param {string} props.status - Current status filter ('all' or a status value)
 * @param {(status: string) => void} props.onStatusChange
 * @param {string} props.search - Current text search value
 * @param {(search: string) => void} props.onSearchChange
 */
export const AppointmentFilters = ({
  status,
  onStatusChange,
  search,
  onSearchChange,
}) => {
  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <label htmlFor="filter-status" className={styles.filterLabel}>
          Status
        </label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className={styles.filterSelect}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s === 'all'
                ? 'All Statuses'
                : s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label htmlFor="filter-search" className={styles.filterLabel}>
          Search
        </label>
        <input
          id="filter-search"
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter by reason..."
          className={styles.filterInput}
        />
      </div>
    </div>
  )
}

export default AppointmentFilters
