import { useCallback, useEffect, useRef, useState } from 'react'
import AvailabilityApi from '../api'

/**
 * Loads availability slots for a given vet and date with correct lifecycle
 * semantics. Uses an AbortController to prevent stale overwrites and
 * unmount state updates.
 *
 * No fetch is performed if either `vetId` or `date` is falsy.
 *
 * @param {string} vetId - The veterinarian ID.
 * @param {string} date - ISO date string, e.g. "2026-08-05".
 * @returns {{
 *   data: Array<import('../model').AvailabilitySlot>,
 *   loading: boolean,
 *   error: object|null,
 *   refetch: () => AbortController
 * }}
 */
export const useAvailability = (vetId, date) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const controllerRef = useRef(null)

  const load = useCallback((vetIdValue, dateValue) => {
    if (controllerRef.current) {
      controllerRef.current.abort()
    }

    if (!vetIdValue || !dateValue) {
      setData([])
      setLoading(false)
      setError(null)
      return null
    }

    const controller = new AbortController()
    controllerRef.current = controller

    setLoading(true)
    setError(null)

    AvailabilityApi.byVetAndDate(vetIdValue, dateValue)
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
    // [vetId, date, load] so cascading re-renders are impossible.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    const controller = load(vetId, date)

    return () => {
      if (controller) controller.abort()
    }
  }, [vetId, date, load])

  const refetch = useCallback(() => {
    return load(vetId, date)
  }, [vetId, date, load])

  return { data, loading, error, refetch }
}

export default useAvailability
