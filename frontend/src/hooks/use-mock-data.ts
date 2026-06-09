'use client'

import { useState, useEffect, useCallback } from 'react'
import { fetchMockData } from '@/lib/mock-api'
import type { MockData } from '@/lib/types'

interface UseMockDataResult {
  data: MockData | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useMockData(): UseMockDataResult {
  const [data, setData] = useState<MockData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    fetchMockData()
      .then(setData)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unknown error')
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { data, loading, error, refetch: load }
}
