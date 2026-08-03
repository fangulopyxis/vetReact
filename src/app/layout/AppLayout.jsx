import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Topbar from './Topbar'
import styles from './AppLayout.module.css'

export const AppLayout = () => {
  return (
    <div className={styles.layout}>
      <Topbar />
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
