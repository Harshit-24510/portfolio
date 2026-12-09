import { useCallback, useEffect, useState } from 'react'
import { PERSON } from '../data/profile'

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
    live?: boolean
    error?: string
  }
  codeforces?: {
    handle?: string
    url?: string
    rating?: number | null
    maxRating?: number | null
    rank?: string | null
    maxRank?: string | null
    totalSolved?: number | null
    live?: boolean
    error?: string
  }
  leetcode?: {
    username?: string
    url?: string
    ranking?: number | null
    contestRating?: number | null
    attendedContests?: number | null
    totalSolved?: number | null
    easy?: number | null
    medium?: number | null
    hard?: number | null
    live?: boolean
    error?: string
  }
  codechef?: {
    handle?: string
    url?: string
    rating?: number | null
    maxRating?: number | null
    stars?: number | null
    totalSolved?: number | null
    live?: boolean
    error?: string
  }
  gfg?: {
    handle?: string
    url?: string
    totalSolved?: number | null
    codingScore?: number | null
    instituteRank?: number | null
    live?: boolean
    error?: string
  }
  totals?: {
    totalSolved: number
    breakdown: {
      leetcode: number
      codechef: number
      codeforces: number
      gfg: number
    }
    livePlatforms: number
    totalPlatforms: number
  }
  fetchedAt?: string
  cached?: boolean
}

const BASELINE: LiveStats = {
  leetcode: {
    username: PERSON.handles.leetcode,
    url: PERSON.leetcode,
    ranking: 149608,
    contestRating: 1719,
    attendedContests: 3,
    totalSolved: 601,
    easy: 213,
    medium: 317,
    hard: 71,
  },
  codechef: {
    handle: PERSON.handles.codechef,
    url: PERSON.codechef,
    rating: 1649,
    maxRating: 1649,
    stars: 3,
    totalSolved: 64,
  },
  codeforces: {
    handle: PERSON.handles.codeforces,
    url: PERSON.codeforces,
    rating: 678,
    maxRating: 678,
    rank: 'newbie',
    maxRank: 'newbie',
    totalSolved: 39,
  },
  gfg: {
    handle: PERSON.handles.gfg,
    url: PERSON.gfg,
    totalSolved: 35,
    codingScore: 102,
    instituteRank: 417,
  },
  github: {
    login: PERSON.handles.github,
    name: PERSON.name,
    publicRepos: 12,
    followers: 0,
    repos: [],
  },
  totals: {
    totalSolved: 739,
    breakdown: { leetcode: 601, codechef: 64, codeforces: 39, gfg: 35 },
    livePlatforms: 0,
    totalPlatforms: 4,
  },
}

/**
 * Browser-side direct fallback (only triggered if deployed to pure static hosting
 * without /api/stats, e.g. GitHub Pages). Codeforces & GitHub support browser CORS.
 */
async function clientSideFallback(): Promise<LiveStats> {
  const next: LiveStats = structuredClone(BASELINE)
  try {
    const [cfInfoR, cfSubR, ghUserR, ghReposR] = await Promise.allSettled([
      fetch(`https://codeforces.com/api/user.info?handles=${PERSON.handles.codeforces}`),
      fetch(
        `https://codeforces.com/api/user.status?handle=${PERSON.handles.codeforces}&from=1&count=10000`,
      ),
      fetch(`https://api.github.com/users/${PERSON.handles.github}`),
      fetch(`https://api.github.com/users/${PERSON.handles.github}/repos?per_page=100&sort=updated`),
    ])

    let cfSolved = BASELINE.codeforces!.totalSolved!
    if (cfSubR.status === 'fulfilled' && cfSubR.value.ok) {
      const subJson = await cfSubR.value.json()
      if (subJson.status === 'OK' && Array.isArray(subJson.result)) {
        const set = new Set<string>()
        for (const s of subJson.result) {
          if (s.verdict === 'OK' && s.problem) {
            set.add(`${s.problem.contestId || 'p'}-${s.problem.index}-${s.problem.name}`)
          }
        }
        cfSolved = set.size
      }
    }
    if (cfInfoR.status === 'fulfilled' && cfInfoR.value.ok) {
      const infoJson = await cfInfoR.value.json()
      const u = infoJson?.result?.[0]
      if (u) {
        next.codeforces = {
          handle: u.handle,
          url: PERSON.codeforces,
          rating: u.rating ?? null,
          maxRating: u.maxRating ?? null,
          rank: u.rank ?? null,
          maxRank: u.maxRank ?? null,
          totalSolved: cfSolved,
          live: true,
        }
      }
    }

    if (ghUserR.status === 'fulfilled' && ghUserR.value.ok) {
      const u = await ghUserR.value.json()
      const reposRaw =
        ghReposR.status === 'fulfilled' && ghReposR.value.ok ? await ghReposR.value.json() : []
      next.github = {
        login: u.login,
        name: u.name,
        avatar: u.avatar_url,
        followers: u.followers,
        publicRepos: u.public_repos,
        repos: (Array.isArray(reposRaw) ? reposRaw : [])
          .filter((r: { fork?: boolean }) => !r.fork)
          .map((r: Record<string, unknown>) => ({
            name: String(r.name),
            description: (r.description as string) || null,
            language: (r.language as string) || null,
            stars: Number(r.stargazers_count || 0),
            updatedAt: String(r.pushed_at || r.updated_at || ''),
            url: String(r.html_url),
            homepage: (r.homepage as string) || null,
          })),
        live: true,
      }
    }

    const lc = next.leetcode?.totalSolved ?? 0
    const cc = next.codechef?.totalSolved ?? 0
    const cf = next.codeforces?.totalSolved ?? 0
    const gfg = next.gfg?.totalSolved ?? 0
    next.totals = {
      totalSolved: lc + cc + cf + gfg,
      breakdown: { leetcode: lc, codechef: cc, codeforces: cf, gfg },
      livePlatforms: next.codeforces?.live ? 1 : 0,
      totalPlatforms: 4,
    }
    next.fetchedAt = new Date().toISOString()
  } catch {
    // keep baseline
  }
  return next
}

export function getTotalSolved(stats: LiveStats | null): number {
  if (stats?.totals && typeof stats.totals.totalSolved === 'number' && stats.totals.totalSolved > 0) {
    return stats.totals.totalSolved
  }
  const sum =
    Number(stats?.leetcode?.totalSolved ?? 0) +
    Number(stats?.codechef?.totalSolved ?? 0) +
    Number(stats?.codeforces?.totalSolved ?? 0) +
    Number(stats?.gfg?.totalSolved ?? 0)
  return sum > 0 ? sum : BASELINE.totals!.totalSolved
}

export function useStats() {
  const [data, setData] = useState<LiveStats>(BASELINE)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(async (force = false) => {
    if (force) setRefreshing(true)
    try {
      const res = await fetch(force ? '/api/stats?refresh=1' : '/api/stats')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json: LiveStats = await res.json()
      setData(json)
    } catch {
      const fb = await clientSideFallback()
      setData(fb)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    load(false)
    // Auto-refresh live solved count every 5 minutes while page is open
    const id = window.setInterval(() => load(false), 5 * 60 * 1000)
    return () => window.clearInterval(id)
  }, [load])

  const refresh = useCallback(() => load(true), [load])
  const totalSolved = getTotalSolved(data)

  return { data, loading, refreshing, refresh, totalSolved }
}
