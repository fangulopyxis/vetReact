import { useSession } from '../../app/providers'
import { useTheme } from '../../app/providers'
import styles from './Topbar.module.css'

export const Topbar = () => {
  const { staff } = useSession()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={styles.topbar}>
      <div className={styles.session}>
        <span className={styles.avatar}>{staff.name.charAt(0)}</span>
        <span className={styles.name}>{staff.name}</span>
        <span className={styles.role}>{staff.role}</span>
      </div>
      <button
        type="button"
        className={styles.themeToggle}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  )
}

export default Topbar
