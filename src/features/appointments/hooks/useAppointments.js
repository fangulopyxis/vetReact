import { useCallback, useEffect, useRef, useState } from 'react'
import AppointmentsApi from '../api'

/**
 * Loads appointments for a given date with correct lifecycle semantics.
 * Returns a standardized `{ data, loading, error, refetch }` shape.
 *
 * Uses an AbortController to prevent stale overwrites and unmount state
 * updates. Re-fetches automatically when `date` changes.
 *
 * @param {string} date - ISO date string, e.g. "2026-08-05".
 * @returns {{
 *   data: Array<import('../model').Appointment>,
 *   loading: boolean,
 *   error: object|null,
 *   refetch: () => AbortController
 * }}
 */
export const useAppointments = (date) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const controllerRef = useRef(null)

  const load = useCallback((dateValue) => {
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
          setData(res.data.data)
          setError(null)
        } else {
          setData([])
          setError(res.error || res)
        }
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setData([])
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

  return { data, loading, error, refetch }
}

export default useAppointments
