import { PageSkeleton } from '../../components/ui'

export const PetsPage = () => {
  return (
    <PageSkeleton title="Pets" description="Manage your clients pet records.">
      <div className="placeholder">
        <p>Pet registry UI will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default PetsPage
