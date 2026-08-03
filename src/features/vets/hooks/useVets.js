import { useCallback, useEffect, useRef, useState } from 'react'
import VetsApi from '../api'

/**
 * Loads all veterinarians with correct lifecycle semantics.
 * Returns a standardized `{ data, loading, error, refetch }` shape.
 *
 * Uses an AbortController to prevent stale overwrites and unmount state
 * updates. Fetches once on mount.
 *
 * @returns {{
 *   data: Array<import('../model').Vet>,
 *   loading: boolean,
 *   error: object|null,
 *   refetch: () => AbortController
 * }}
 */
export const useVets = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const controllerRef = useRef(null)

  const load = useCallback(() => {
    if (controllerRef.current) {
      controllerRef.current.abort()
    }
    const controller = new AbortController()
    controllerRef.current = controller

    setLoading(true)
    setError(null)

    VetsApi.list()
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
    // [load] so cascading re-renders are impossible.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    const controller = load()

    return () => {
      controller.abort()
    }
  }, [load])

  const refetch = useCallback(() => {
    return load()
  }, [load])

  return { data, loading, error, refetch }
}

export default useVets
