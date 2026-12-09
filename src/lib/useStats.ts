import { useEffect, useRef, useState } from 'react'
import { CODING_PROFILES, type CodingPlatform } from '../data/profile'
import verifiedSnapshot from '../../server/solved-snapshot.json'

export type Repo = {
  name: string
  description: string | null
  language: string | null
  stars: number
  updatedAt: string
  url: string
  homepage: string | null
}

type Source = { totalSolved?: number | null; updatedAt?: string; stale?: boolean; error?: string }
export type LiveStats = Partial<Record<CodingPlatform, Source>> & {
  github?: {
    login?: string
    name?: string
    avatar?: string
    followers?: number
    publicRepos?: number
    repos?: Repo[]
    error?: string
  }
  codeforces?: Source & {
    handle?: string
    rating?: number | null
    maxRating?: number | null
    rank?: string | null
    maxRank?: string | null
  }
  leetcode?: Source & {
    username?: string
    ranking?: number | null
    easy?: number | null
    medium?: number | null
    hard?: number | null
  }
  codechef?: Source & {
    handle?: string
    rating?: number | null
    maxRating?: number | null
    stars?: number | null
  }
  fetchedAt?: string
  cached?: boolean
}

export function hasSolved(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

export function solveSummary(stats: LiveStats | null) {
  const reported = CODING_PROFILES.map(({ id }) => stats?.[id]).filter(
    (s): s is Source & { totalSolved: number } => !!s && hasSolved(s.totalSolved),
  )
  const count = reported.length
  const complete = count === CODING_PROFILES.length
  const value = count ? reported.reduce((sum, s) => sum + s.totalSolved, 0) : null
  return {
    value,
    count,
    complete,
    stale: reported.some((s) => s.stale || s.error),
    label: value === null ? '—' : value.toLocaleString() + (complete ? '' : '+'),
    updatedAt:
      reported
        .map((s) => s.updatedAt)
        .filter((s): s is string => !!s)
        .sort()[0] ?? null,
  }
}

const KEY = 'hp:verified-scores:v1'
const INTERVAL = 5 * 60_000

/** Keep last verified numbers visible across reloads and temporary provider outages. */
function reconcile(next: LiveStats, previous: LiveStats | null): LiveStats {
  const result = { ...next }
  for (const { id } of CODING_PROFILES) {
    const prior = previous?.[id]
    const incoming = next[id]
    if (
      prior &&
      hasSolved(prior.totalSolved) &&
      (!hasSolved(incoming?.totalSolved) ||
        (incoming?.stale && (prior.updatedAt ?? '') > (incoming.updatedAt ?? '')))
    ) {
      result[id] = { ...prior, stale: true }
    }
  }
  return result
}

function readSaved(): LiveStats | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return reconcile(verifiedSnapshot, saved)
  } catch {
    return verifiedSnapshot
  }
}

export function useStats() {
  const [data, setData] = useState<LiveStats | null>(readSaved)
  const [loading, setLoading] = useState(true)
  const requestRefresh = useRef<(() => void) | null>(null)
  useEffect(() => {
    let active = true,
      busy = false,
      lastAttempt = 0
    const ctrl = new AbortController()
    const refresh = async (manual = false) => {
      if (busy || document.hidden) return
      busy = true
      setLoading(true)
      try {
        const r = await fetch(manual ? '/api/stats?refresh=1' : '/api/stats', {
          signal: ctrl.signal,
          cache: 'no-store',
        })
        if (!r.ok) throw new Error('Stats service unavailable')
        const incoming: LiveStats = await r.json()
        if (active) setData((prior) => reconcile(incoming, prior))
      } catch {
        if (active) setData((prior) => (prior ? { ...prior, ...reconcile({}, prior) } : null))
      } finally {
        busy = false
        lastAttempt = Date.now()
        if (active) setLoading(false)
      }
    }
    const onVisible = () => {
      if (!document.hidden && Date.now() - lastAttempt >= INTERVAL) void refresh()
    }
    const onOnline = () => { void refresh() }
    requestRefresh.current = () => { void refresh(true) }
    void refresh()
    const timer = window.setInterval(onVisible, 15_000)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('online', onOnline)
    return () => {
      active = false
      requestRefresh.current = null
      ctrl.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('online', onOnline)
    }
  }, [])
  useEffect(() => {
    if (!solveSummary(data).count) return
    try {
      localStorage.setItem(KEY, JSON.stringify(reconcile({}, data)))
    } catch {
      /* storage is optional */
    }
  }, [data])
  return { data, loading, refresh: () => requestRefresh.current?.() }
}
