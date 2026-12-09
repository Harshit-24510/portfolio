import { readFileSync } from 'node:fs'
import { providers } from './providers.mjs'

const TTL = 5 * 60_000
const seed = JSON.parse(readFileSync(new URL('./solved-snapshot.json', import.meta.url), 'utf8'))

async function withDeadline(load, ms) {
  const controller = new AbortController()
  let timer
  try {
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        const error = new Error('Upstream request timed out')
        controller.abort(error)
        reject(error)
      }, ms)
    })
    return await Promise.race([load(controller.signal), deadline])
  } finally {
    clearTimeout(timer)
    controller.abort() // Also cancels an outstanding sibling request on partial failure.
  }
}

export function createStatsGetter({ sources = providers, snapshot = {}, now = Date.now, timeoutMs = 15_000 } = {}) {
  const lastGood = new Map(Object.entries(snapshot))
  let cached, expiresAt, pending

  async function refresh() {
    const rows = await Promise.all(Object.entries(sources).map(async ([id, load]) => {
      try {
        const value = await withDeadline(load, timeoutMs)
        if (!value || value.error) throw new Error(value?.error || 'Invalid upstream response')
        if (id !== 'github' && (!Number.isSafeInteger(value.totalSolved) || value.totalSolved < 0)) {
          throw new Error('Missing or invalid solved count')
        }
        const data = { ...value, updatedAt: new Date(now()).toISOString(), stale: false }
        lastGood.set(id, data)
        return [id, data]
      } catch (err) {
        const previous = lastGood.get(id) ?? (id === 'github' ? {} : { totalSolved: null })
        return [id, { ...previous, stale: true, error: err instanceof Error ? err.message : 'Upstream request failed' }]
      }
    }))
    const at = now()
    cached = { ...Object.fromEntries(rows), fetchedAt: new Date(at).toISOString(), cached: false }
    // Cache failed attempts too, without advancing their last-success timestamps.
    expiresAt = at + TTL
    return cached
  }

  return function getStats() {
    if (cached && now() < expiresAt) return Promise.resolve({ ...cached, cached: true })
    if (!pending) pending = refresh().finally(() => { pending = undefined })
    return pending
  }
}

export const getStats = createStatsGetter({ snapshot: seed })
