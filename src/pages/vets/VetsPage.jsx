import { PageSkeleton } from '../../components/ui'

export const VetsPage = () => {
  return (
    <PageSkeleton
      title="Veterinarians"
      description="Manage veterinarian staff profiles."
    >
      <div className="placeholder">
        <p>Vet directory UI will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default VetsPage
