import { PageSkeleton } from '../../components/ui'

export const MedicalRecordsPage = () => {
  return (
    <PageSkeleton
      title="Medical Records"
      description="View patient medical histories."
    >
      <div className="placeholder">
        <p>Medical records UI will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default MedicalRecordsPage
