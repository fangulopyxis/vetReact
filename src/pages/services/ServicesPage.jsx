import { PageSkeleton } from '../../components/ui'

export const ServicesPage = () => {
  return (
    <PageSkeleton
      title="Services"
      description="Manage clinic service offerings."
    >
      <div className="placeholder">
        <p>Service catalog UI will be implemented in a future iteration.</p>
      </div>
    </PageSkeleton>
  )
}

export default ServicesPage
