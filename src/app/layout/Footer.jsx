import styles from './Footer.module.css'

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>&copy; {new Date().getFullYear()} VetLab. All rights reserved.</p>
        <p className={styles.version}>v0.0.0</p>
      </div>
    </footer>
  )
}

export default Footer
