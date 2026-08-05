import styles from './ReportsFallback.module.css'

export const ReportsFallback = () => {
  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.skeleton} ${styles.title}`} />
        <div className={`${styles.skeleton} ${styles.description}`} />
      </header>
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.card}>
            <div className={`${styles.skeleton} ${styles.cardIcon}`} />
            <div className={`${styles.skeleton} ${styles.cardTitle}`} />
            <div className={`${styles.skeleton} ${styles.cardValue}`} />
            <div className={`${styles.skeleton} ${styles.cardBar}`} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ReportsFallback
