import { PageSkeleton } from '../../components/ui'

export const OwnersPage = () => {
  return (
    <PageSkeleton title="Owners" description="Manage client owner information.">
      <div className="placeholder">
        <p>Owner directory UI will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default OwnersPage
