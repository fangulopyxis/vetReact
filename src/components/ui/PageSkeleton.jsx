import styles from './PageSkeleton.module.css'

export const PageSkeleton = ({ title, description, children }) => {  
  return (
    <section className={styles.page}>
      {title && (
        <header className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.description}>{description}</p>}
        </header>
      )}
      <div className={styles.content}>{children}</div>
    </section>
  )
}

export default PageSkeleton
