import { useEffect, useState } from 'react'

export type Repo = {
  name: string
  description: string | null
  language: string | null
  stars: number
  updatedAt: string
  url: string
  homepage: string | null
}

export type LiveStats = {
  github?: {
    login?: string
    name?: string
    avatar?: string
    followers?: number
    publicRepos?: number
    repos?: Repo[]
    error?: string
  }
  codeforces?: {
    handle?: string
    rating?: number | null
    maxRating?: number | null
    rank?: string | null
    maxRank?: string | null
    error?: string
  }
  leetcode?: {
    username?: string
    ranking?: number | null
    totalSolved?: number | null
    easy?: number | null
    medium?: number | null
    hard?: number | null
    error?: string
  }
  codechef?: {
    handle?: string
    rating?: number | null
    maxRating?: number | null
    stars?: number | null
    error?: string
  }
  fetchedAt?: string
  cached?: boolean
}

export function useStats() {
  const [data, setData] = useState<LiveStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad status'))))
      .then((json: LiveStats) => {
        if (alive) setData(json)
      })
      .catch(() => {
        if (alive) setData(null)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  return { data, loading }
}
