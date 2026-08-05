import { useMemo } from 'react'
import { useVets } from '../../vets/hooks'
import { useAppointmentsByDate } from '../../appointments/hooks'
import { generateTimeSlots, buildGridData } from '../model'

export const useSchedulingGrid = (date, options = {}) => {
  const { startHour = 8, endHour = 18 } = options

  const { data: vets, loading: vetsLoading } = useVets()
  const {
    appointments,
    loading: appointmentsLoading,
    error,
    refetch,
  } = useAppointmentsByDate(date)

  const timeSlots = useMemo(
    () => generateTimeSlots(startHour, endHour),
    [startHour, endHour],
  )

  const gridData = useMemo(
    () => buildGridData(timeSlots, appointments, vets),
    [timeSlots, appointments, vets],
  )

  const loading = vetsLoading || appointmentsLoading

  return { vets, timeSlots, gridData, loading, error, refetch }
}

export default useSchedulingGrid
