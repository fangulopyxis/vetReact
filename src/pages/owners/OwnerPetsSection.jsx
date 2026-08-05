import { use } from 'react'
import { getPetsPromise } from './promiseCache'
import styles from './OwnerProfilePage.module.css'

export const OwnerPetsSection = ({ ownerId }) => {
  const response = use(getPetsPromise())
  const pets = response.data.data.filter((pet) => pet.ownerId === ownerId)

  if (pets.length === 0) {
    return <p className={styles.empty}>No pets registered.</p>
  }

  return (
    <div className={styles.petGrid}>
      {pets.map((pet) => (
        <div key={pet.id} className={styles.petCard}>
          <h3 className={styles.petName}>{pet.name}</h3>
          <p className={styles.petDetail}>
            {pet.species} · {pet.breed}
          </p>
          <p className={styles.petDetail}>
            {pet.gender} · {pet.weight}kg
          </p>
          {pet.color && <p className={styles.petDetail}>Color: {pet.color}</p>}
        </div>
      ))}
    </div>
  )
}

export default OwnerPetsSection
