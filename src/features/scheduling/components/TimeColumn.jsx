import { memo } from 'react'
import styles from './TimeColumn.module.css'

export const TimeColumn = memo(({ timeSlots, style }) => {
  return (
    <div className={styles.timeColumn} style={style}>
      {timeSlots.map((slot) => (
        <div key={slot.id} className={styles.timeSlot}>
          <span className={styles.timeLabel}>{slot.label}</span>
        </div>
      ))}
    </div>
  )
})

TimeColumn.displayName = 'TimeColumn'

export default TimeColumn
