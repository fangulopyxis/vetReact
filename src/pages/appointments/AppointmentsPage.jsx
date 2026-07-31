import { PageSkeleton } from '../../components/ui'

export const AppointmentsPage = () => {
  return (
    <PageSkeleton
      title="Appointments"
      description="View and manage appointment schedules."
    >
      <div className="placeholder">
        <p>
          Appointment list and scheduling UI will be implemented in a future
          iteration.
        </p>
      </div>
    </PageSkeleton>
  )
}

export default AppointmentsPage
