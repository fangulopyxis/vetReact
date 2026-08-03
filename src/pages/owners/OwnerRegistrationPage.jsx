import { PageSkeleton } from '../../components/ui'
import { OwnerPetWizard } from '../../features/owners/components'

export const OwnerRegistrationPage = () => {
  return (
    <PageSkeleton
      title="Register Owner & Pet"
      description="Add a new client and their first pet to the system."
    >
      <OwnerPetWizard />
    </PageSkeleton>
  )
}

export default OwnerRegistrationPage
