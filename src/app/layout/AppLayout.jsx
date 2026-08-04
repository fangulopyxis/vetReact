import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Topbar from './Topbar'
import { ToastProvider } from '../../components/ui'
import styles from './AppLayout.module.css'

export const AppLayout = () => {
  return (
    <ToastProvider>
      <div className={styles.layout}>
        <Topbar />
        <Header />
        <main className={styles.main}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  )
}

export default AppLayout
