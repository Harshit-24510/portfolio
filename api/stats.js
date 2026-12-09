import { getStats } from '../lib/fetchStats.mjs'

/**
 * Vercel Serverless Function -> GET /api/stats
 * Automatically deployed when you import this repo on Vercel.
 */
export default async function handler(req, res) {
  try {
    const force =
      req?.query?.refresh === '1' ||
      (typeof req?.url === 'string' && req.url.includes('refresh=1'))
    const data = await getStats({ force })
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader(
      'Cache-Control',
      force ? 'no-store' : 'public, s-maxage=180, stale-while-revalidate=300',
    )
    res.status(200).end(JSON.stringify(data))
  } catch (err) {
    res.status(500).end(JSON.stringify({ error: String(err?.message || err) }))
  }
}
