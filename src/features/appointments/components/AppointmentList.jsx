import { useState, useMemo, useCallback } from 'react'
import { formatDateTime } from '../../../shared/lib'
import { AppointmentFilters } from './AppointmentFilters'
import styles from './AppointmentList.module.css'

/**
 * @typedef {'dateTime'|'status'|'reason'|'durationMinutes'} SortField
 * @typedef {'asc'|'desc'} SortDirection
 * @typedef {{ field: SortField, direction: SortDirection }} SortState
 */

const STATUS_CLASSES = {
  scheduled: styles.statusScheduled,
  completed: styles.statusCompleted,
  cancelled: styles.statusCancelled,
  'no-show': styles.statusNoShow,
  rescheduled: styles.statusRescheduled,
}

const COLUMNS = [
  { key: 'dateTime', label: 'Date & Time', sortable: true },
  { key: 'reason', label: 'Reason', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'durationMinutes', label: 'Duration', sortable: true },
]

/**
 * Sorts appointments by the given field and direction.
 */
const sortAppointments = (appointments, sort) => {
  if (!sort) return appointments

  return [...appointments].sort((a, b) => {
    let aVal = a[sort.field]
    let bVal = b[sort.field]

    // Normalize for comparison
    if (sort.field === 'dateTime') {
      aVal = aVal || ''
      bVal = bVal || ''
    } else if (sort.field === 'durationMinutes') {
      aVal = Number(aVal) || 0
      bVal = Number(bVal) || 0
    } else {
      aVal = String(aVal || '').toLowerCase()
      bVal = String(bVal || '').toLowerCase()
    }

    if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1
    if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1
    return 0
  })
}

/**
 * Filters appointments by status and text search.
 */
const filterAppointments = (appointments, status, search) => {
  let result = appointments

  if (status && status !== 'all') {
    result = result.filter((appt) => appt.status === status)
  }

  if (search) {
    const query = search.toLowerCase()
    result = result.filter(
      (appt) =>
        (appt.reason && appt.reason.toLowerCase().includes(query)) ||
        (appt.status && appt.status.toLowerCase().includes(query)),
    )
  }

  return result
}

/**
 * Sortable column header component.
 */
const SortableHeader = ({ column, sort, onSort }) => {
  const isActive = sort.field === column.key
  const direction = isActive ? sort.direction : null

  return (
    <th
      className={`${styles.th} ${styles.sortableTh}`}
      onClick={() => onSort(column.key)}
      aria-sort={
        isActive ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'
      }
    >
      {column.label}
      <span
        className={`${styles.sortIndicator} ${isActive ? styles.sortIndicatorActive : ''}`}
      >
        {isActive ? (direction === 'asc' ? '▲' : '▼') : '⇅'}
      </span>
    </th>
  )
}

/**
 * Appointment list with client-side filtering and sorting.
 *
 * Uses stable `appt.id` keys for correct React reconciliation.
 * Index-based keys break when the list is filtered or sorted because
 * React cannot distinguish between "same element moved" and "different
 * element at the same position", leading to stale DOM state and
 * incorrect updates.
 *
 * @param {object} props
 * @param {Array} props.appointments - Array of appointment objects
 * @param {boolean} props.loading - Whether data is loading
 * @param {string|null} props.error - Error message if any
 * @param {() => void} props.onRefresh - Callback to refresh data
 */
export const AppointmentList = ({
  appointments = [],
  loading = false,
  error = null,
  onRefresh,
}) => {
  const [status, setStatus] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState({ field: 'dateTime', direction: 'asc' })

  const handleSort = useCallback((field) => {
    setSort((prev) => ({
      field,
      direction:
        prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }, [])

  const filtered = useMemo(
    () => filterAppointments(appointments, status, search),
    [appointments, status, search],
  )

  const sorted = useMemo(
    () => sortAppointments(filtered, sort),
    [filtered, sort],
  )

  if (loading) {
    return <p className={styles.count}>Loading appointments...</p>
  }

  if (error) {
    return (
      <p className={styles.count} role="alert">
        {error.message || 'Failed to load appointments.'}
      </p>
    )
  }

  return (
    <div>
      <AppointmentFilters
        status={status}
        onStatusChange={setStatus}
        search={search}
        onSearchChange={setSearch}
      />

      <p className={styles.count}>
        {sorted.length} appointment{sorted.length !== 1 ? 's' : ''}
        {status !== 'all' || search ? ' (filtered)' : ''}
      </p>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <SortableHeader
                  key={col.key}
                  column={col}
                  sort={sort}
                  onSort={handleSort}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td className={styles.empty} colSpan={COLUMNS.length}>
                  No appointments match your filters.
                </td>
              </tr>
            ) : (
              /*
               * KEY USAGE: We use `appt.id` (a stable, unique identifier)
               * instead of the array index. This ensures React can correctly
               * match elements across re-renders when the list is filtered
               * or sorted.
               *
               * WHY INDEX KEYS BREAK:
               * - Filter removes item at index 2 → React sees index 0,1,2
               *   and thinks the item at index 2 changed (instead of item 3
               *   moving to index 2). This causes stale DOM state, incorrect
               *   updates, and potential input focus loss.
               *
               * - Sort reorders items → same problem. React updates the DOM
               *   nodes at each index rather than moving existing nodes.
               *
               * WITH ID KEYS:
               * - Filter removes item with id "appt-3" → React unmounts only
               *   that item's DOM node, leaves others untouched.
               * - Sort reorders → React moves existing DOM nodes to new
               *   positions, preserving internal state.
               */
              sorted.map((appt) => (
                <tr key={appt.id} className={styles.row}>
                  <td className={styles.td}>
                    {formatDateTime(appt.dateTime) || '—'}
                  </td>
                  <td className={styles.td}>
                    {appt.reason || 'No reason provided'}
                  </td>
                  <td className={styles.td}>
                    <span
                      className={`${styles.status} ${STATUS_CLASSES[appt.status] || ''}`}
                    >
                      {appt.status}
                    </span>
                  </td>
                  <td className={styles.td}>
                    {appt.durationMinutes ? `${appt.durationMinutes} min` : '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AppointmentList
