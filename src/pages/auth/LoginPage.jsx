import { PageSkeleton } from '../../components/ui'

export const LoginPage = () => {
  return (
    <PageSkeleton title="Login" description="Sign in to your VetLab account.">
      <div className="placeholder">
        <p>Authentication flow will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default LoginPage
