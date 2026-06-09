import type { MockData } from './types'

const BASE = '/mock-data.json' // swap to real API endpoint in Phase 5

export async function fetchMockData(): Promise<MockData> {
  const res = await fetch(BASE, { cache: 'no-store' })
  if (!res.ok) {
    throw new Error(`Failed to load data: ${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<MockData>
}
