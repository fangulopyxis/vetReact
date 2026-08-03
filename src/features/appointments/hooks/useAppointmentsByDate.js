import { useCallback, useEffect, useRef, useState } from 'react'
import AppointmentsApi from '../api'

/**
 * Loads appointments for a given date with correct lifecycle semantics.
 *
 * Each fetch is tied to an `AbortController`. When the `date` changes or the
 * component unmounts, the previous controller is aborted, which guarantees:
 *  - stale responses can never overwrite newer data (race-condition guard)
 *  - no `setState` runs after the component has unmounted
 *
 * The cancellation is logical: the mock/real transport is not aborted
 * mid-flight, so we verify `controller.signal.aborted` inside every callback
 * before touching state. Aborting is synchronous, so a superseded request is
 * always skipped regardless of resolution order.
 *
 * @param {string} date - ISO date string, e.g. "2026-08-05".
 * @returns {{
 *   appointments: Array<object>,
 *   loading: boolean,
 *   error: object|null,
 *   refetch: () => AbortController
 * }}
 */
export const useAppointmentsByDate = (date) => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const controllerRef = useRef(null)

  const load = useCallback((dateValue) => {
    // Cancel the in-flight request so its result can never overwrite newer data.
    if (controllerRef.current) {
      controllerRef.current.abort()
    }
    const controller = new AbortController()
    controllerRef.current = controller

    setLoading(true)
    setError(null)

    AppointmentsApi.byDate(dateValue)
      .then((res) => {
        if (controller.signal.aborted) return
        if (res.ok) {
          setAppointments(res.data.data)
          setError(null)
        } else {
          setAppointments([])
          setError(res.error || res)
        }
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setAppointments([])
        setError(err)
      })
      .finally(() => {
        if (controller.signal.aborted) return
        setLoading(false)
      })

    return controller
  }, [])

  useEffect(() => {
    // setLoading(true) inside load() is safe: the effect depends only on
    // [date, load] so cascading re-renders are impossible.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    const controller = load(date)

    return () => {
      controller.abort()
    }
  }, [date, load])

  const refetch = useCallback(() => {
    return load(date)
  }, [date, load])

  return { appointments, loading, error, refetch }
}

export default useAppointmentsByDate
