import { useEffect, useState, useCallback } from 'react'
import OwnersApi from '../api'

const applyList = (setOwners, setError) => (res) => {
  if (res.ok) {
    setOwners(res.data.data)
  } else {
    setOwners([])
    setError(res.error || res)
  }
}

export const useOwners = () => {
  const [owners, setOwners] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [created, setCreated] = useState(null)

  useEffect(() => {
    let active = true
    OwnersApi.list()
      .then((res) => {
        if (active) applyList(setOwners, setError)(res)
      })
      .catch((err) => {
        if (active) setError(err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [setOwners, setError])

  const list = useCallback(() => {
    let active = true
    setLoading(true)
    setError(null)
    OwnersApi.list()
      .then((res) => {
        if (active) applyList(setOwners, setError)(res)
      })
      .catch((err) => {
        if (active) setError(err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [setOwners, setError])

  const create = useCallback(
    async (data) => {
      setCreated(null)
      setLoading(true)
      try {
        const res = await OwnersApi.create(data)
        if (res.ok) {
          setCreated(res.data.data)
          setOwners((prev) => [...prev, res.data.data])
          return { ok: true, data: res.data.data }
        }
        setError(res.error || res)
        return { ok: false, error: res.error || res }
      } catch (err) {
        setError(err)
        return { ok: false, error: err }
      } finally {
        setLoading(false)
      }
    },
    [setOwners, setError],
  )

  return { owners, loading, error, created, list, create, refetch: list }
}

export default useOwners
