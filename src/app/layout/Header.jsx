import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const navLinks = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/appointments', label: 'Appointments', icon: '📅' },
  { to: '/pets', label: 'Pets', icon: '🐾' },
  { to: '/owners', label: 'Owners', icon: '👥' },
  { to: '/vets', label: 'Vets', icon: '🩺' },
  { to: '/services', label: 'Services', icon: '🔧' },
  { to: '/medical-records', label: 'Medical Records', icon: '📋' },
]

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>VetLab</div>
      <nav className={styles.nav}>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            <span className={styles.navIcon}>{link.icon}</span>
            <span className={styles.navLabel}>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
