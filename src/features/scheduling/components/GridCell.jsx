import { memo } from 'react'
import { GRID_STATUS } from '../model'
import styles from './GridCell.module.css'

export const GridCell = memo(
  ({ status, slot, appointment, onClick, vetId }) => {
    const handleClick = () => {
      if (status === GRID_STATUS.AVAILABLE && onClick) {
        onClick(vetId, slot?.id)
      }
    }

    const cellClass = `${styles.cell} ${styles[status]}`

    return (
      <button
        type="button"
        className={cellClass}
        onClick={handleClick}
        disabled={status !== GRID_STATUS.AVAILABLE}
        data-testid={`grid-cell-${vetId}-${slot?.id}`}
        aria-label={`${slot?.startTime || ''} - ${status}`}
      >
        {status === GRID_STATUS.BOOKED && appointment && (
          <span className={styles.appointmentInfo}>
            {appointment.reason || 'Booked'}
          </span>
        )}
        {status === GRID_STATUS.AVAILABLE && (
          <span className={styles.availableText}>Available</span>
        )}
      </button>
    )
  },
)

GridCell.displayName = 'GridCell'

export default GridCell
