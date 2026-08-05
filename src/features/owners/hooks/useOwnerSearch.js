import { useState, useTransition, useMemo } from 'react'
import { generateLargeOwners } from '../../../shared/utils/generateLargeOwners'

export const useOwnerSearch = (count = 10000) => {
  const allOwners = useMemo(() => generateLargeOwners(count), [count])
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(allOwners)
  const [isPending, startTransition] = useTransition()

  const handleSearch = (value) => {
    setQuery(value)
    startTransition(() => {
      const q = value.toLowerCase().trim()
      if (!q) {
        setResults(allOwners)
        return
      }
      setResults(
        allOwners.filter(
          (o) =>
            `${o.firstName} ${o.lastName}`.toLowerCase().includes(q) ||
            o.email.toLowerCase().includes(q) ||
            o.phone.includes(q) ||
            (o.address?.city || '').toLowerCase().includes(q),
        ),
      )
    })
  }

  return { query, results, total: allOwners.length, isPending, handleSearch }
}

export default useOwnerSearch
