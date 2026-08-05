import { useMemo } from 'react'
import { useAppointmentsByDate } from '../../appointments/hooks'
import {
  generateTimeSlots,
  buildGridData,
  computeGridMetrics,
} from '../../scheduling/model'

const EMPTY_METRICS = { total: 0, occupied: 0, available: 0, percentage: 0 }

/**
 * Combines a vet's generated time slots with live appointment data to produce
 * a scheduling grid and metrics for a single date.
 *
 * Uses useAppointmentsByDate for appointments, then builds a grid column
 * via buildGridData and derives occupancy via computeGridMetrics.
 *
 * @param {object|null} vet - vet object from useVets()
 * @param {string} date - ISO date string, e.g. "2026-08-05"
 * @returns {{
 *   timeSlots: Array<object>,
 *   gridData: Array<Array<object>>,
 *   metrics: { total: number, occupied: number, available: number, percentage: number },
 *   loading: boolean,
 *   error: object|null,
 *   refetch: () => void
 * }}
 */
export const useAvailabilityOverview = (vet, date) => {
  const timeSlots = useMemo(() => generateTimeSlots(), [])

  const { appointments, loading, error, refetch } = useAppointmentsByDate(date)

  const gridData = useMemo(() => {
    if (!vet) return []
    const activeAppointments = appointments.filter(
      (appt) => appt.status !== 'cancelled',
    )
    return buildGridData(timeSlots, activeAppointments, [vet])
  }, [vet, timeSlots, appointments])

  const metrics = useMemo(() => {
    if (!vet || !gridData[0]) return EMPTY_METRICS
    return computeGridMetrics(gridData[0])
  }, [vet, gridData])

  return { timeSlots, gridData, metrics, loading, error, refetch }
}

export default useAvailabilityOverview
