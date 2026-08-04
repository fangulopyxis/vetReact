import { useCallback, useEffect, useRef, useState } from 'react'
import ServicesApi from '../api'

export const useServices = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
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

    ServicesApi.list()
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

export default useServices
