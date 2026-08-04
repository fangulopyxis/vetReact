import { memo } from 'react'
import styles from './GridHeader.module.css'

export const GridHeader = memo(({ vets }) => {
  return (
    <div className={styles.header}>
      <div className={styles.timeHeader}>Time</div>
      {vets.map((vet) => (
        <div key={vet.id} className={styles.vetHeader}>
          <span className={styles.vetName}>
            Dr. {vet.firstName} {vet.lastName}
          </span>
          <span className={styles.vetSpecialization}>
            {vet.specialization}
          </span>
        </div>
      ))}
    </div>
  )
})

GridHeader.displayName = 'GridHeader'

export default GridHeader
