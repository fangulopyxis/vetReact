import { useEffect, useState, useCallback } from 'react'
import MedicalRecordsApi from '../api'

export const useMedicalRecords = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    MedicalRecordsApi.list()
      .then((res) => {
        if (!active) return
        if (res.ok) {
          setData(res.data.data)
        } else {
          setData([])
          setError(res.error || res)
        }
      })
      .catch((err) => {
        if (!active) return
        setData([])
        setError(err)
      })
      .finally(() => {
        if (!active) return
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const refetch = useCallback(() => {
    let active = true
    setLoading(true)
    setError(null)

    MedicalRecordsApi.list()
      .then((res) => {
        if (!active) return
        if (res.ok) {
          setData(res.data.data)
        } else {
          setData([])
          setError(res.error || res)
        }
      })
      .catch((err) => {
        if (!active) return
        setData([])
        setError(err)
      })
      .finally(() => {
        if (!active) return
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { data, loading, error, refetch }
}

export default useMedicalRecords
