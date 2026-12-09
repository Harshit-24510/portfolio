import { getStats } from '../server/stats.mjs'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).end()
  }
  res.setHeader('Cache-Control', 'no-store')
  const refresh = new URL(req.url, 'http://localhost').searchParams.get('refresh') === '1'
  return res.status(200).json(await getStats({ refresh }))
}
