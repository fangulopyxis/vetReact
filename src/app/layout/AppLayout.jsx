import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import styles from './AppLayout.module.css'

export const AppLayout = ({ children }) => {
   return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
