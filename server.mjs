import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(__dirname, 'dist')
const HOST = process.env.HOST || '127.0.0.1'
const PORT = Number(process.env.PORT || process.env.PASEO_PORT || 26426)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

/* ----------------------------- live stats layer ---------------------------- */

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36'

async function fetchWithTimeout(url, init = {}, ms = 9000) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { 'user-agent': UA, accept: '*/*', ...(init.headers || {}) },
    })
    if (!res.ok) throw new Error(`${url} -> ${res.status}`)
    return res
  } finally {
    clearTimeout(timer)
  }
}

const safe = async (fn) => {
  try {
    return await fn()
  } catch (err) {
    return { error: String(err && err.message ? err.message : err) }
  }
}

async function githubStats() {
  const [userRes, repoRes] = await Promise.all([
    fetchWithTimeout('https://api.github.com/users/Harshit-24510', {
      headers: { accept: 'application/vnd.github+json' },
    }),
    fetchWithTimeout(
      'https://api.github.com/users/Harshit-24510/repos?per_page=100&sort=updated',
      { headers: { accept: 'application/vnd.github+json' } },
    ),
  ])
  const user = await userRes.json()
  const repos = await repoRes.json()
  return {
    login: user.login,
    name: user.name,
    avatar: user.avatar_url,
    followers: user.followers,
    publicRepos: user.public_repos,
    repos: (Array.isArray(repos) ? repos : [])
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        updatedAt: r.pushed_at || r.updated_at,
        url: r.html_url,
        homepage: r.homepage,
      })),
  }
}

async function codeforcesStats() {
  const res = await fetchWithTimeout(
    'https://codeforces.com/api/user.info?handles=harshp017',
  )
  const json = await res.json()
  if (json.status !== 'OK') throw new Error('codeforces api: ' + json.comment)
  const u = json.result[0]
  return {
    handle: u.handle,
    rating: u.rating ?? null,
    maxRating: u.maxRating ?? null,
    rank: u.rank ?? null,
    maxRank: u.maxRank ?? null,
    avatar: u.titlePhoto || u.photoUrl,
  }
}

async function leetcodeStats() {
  const res = await fetchWithTimeout('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      referer: 'https://leetcode.com/',
      origin: 'https://leetcode.com',
    },
    body: JSON.stringify({
      query: `query userProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile { ranking reputation starRating }
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
      }`,
      variables: { username: 'Harshit_pareta_45_2004' },
    }),
  })
  const json = await res.json()
  const m = json?.data?.matchedUser
  if (!m) throw new Error('leetcode: no matched user')
  const byDiff = {}
  for (const s of m.submitStatsGlobal?.acSubmissionNum || []) {
    byDiff[s.difficulty] = s.count
  }
  return {
    username: m.username,
    ranking: m.profile?.ranking ?? null,
    totalSolved: byDiff['All'] ?? null,
    easy: byDiff['Easy'] ?? null,
    medium: byDiff['Medium'] ?? null,
    hard: byDiff['Hard'] ?? null,
  }
}

async function codechefStats() {
  const res = await fetchWithTimeout('https://www.codechef.com/users/kingsman_63')
  const html = await res.text()
  const ratingMatch = html.match(/class="rating-number"[^>]*>(\d+)/i) ||
    html.match(/rating-number[^0-9]{0,40}(\d{3,4})/i)
  const starsMatch = html.match(/class="rating-star"[^>]*>\s*(\d)/i)
  const maxMatch = html.match(/Highest\s*Rating[^0-9]{0,40}(\d{3,4})/i)
  const starText = html.match(/(\d)-star/i)
  return {
    handle: 'kingsman_63',
    rating: ratingMatch ? Number(ratingMatch[1]) : null,
    maxRating: maxMatch ? Number(maxMatch[1]) : null,
    stars: starsMatch ? Number(starsMatch[1]) : starText ? Number(starText[1]) : 3,
  }
}

let cache = { at: 0, data: null }
const TTL = 30 * 60 * 1000

async function stats() {
  if (cache.data && Date.now() - cache.at < TTL) {
    return { ...cache.data, cached: true }
  }
  const [github, codeforces, leetcode, codechef] = await Promise.all([
    safe(githubStats),
    safe(codeforcesStats),
    safe(leetcodeStats),
    safe(codechefStats),
  ])
  const data = {
    github,
    codeforces,
    leetcode,
    codechef,
    fetchedAt: new Date().toISOString(),
    cached: false,
  }
  cache = { at: Date.now(), data }
  return data
}

/* ------------------------------- static server ----------------------------- */

async function sendFile(res, filePath) {
  const info = await stat(filePath)
  const ext = path.extname(filePath).toLowerCase()
  res.writeHead(200, {
    'content-type': MIME[ext] || 'application/octet-stream',
    'content-length': info.size,
    'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  })
  const buf = await readFile(filePath)
  res.end(buf)
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
    const pathname = decodeURIComponent(url.pathname)

    if (pathname === '/api/health') {
      res.writeHead(200, { 'content-type': 'application/json' })
      return res.end(JSON.stringify({ ok: true, port: PORT }))
    }

    if (pathname === '/api/stats') {
      const data = await stats()
      res.writeHead(200, {
        'content-type': 'application/json',
        'cache-control': 'public, max-age=120',
      })
      return res.end(JSON.stringify(data))
    }

    if (!existsSync(DIST)) {
      res.writeHead(503, { 'content-type': 'text/plain' })
      return res.end('Build not found. Run `npm run build` first.')
    }

    let filePath = path.normalize(path.join(DIST, pathname))
    if (!filePath.startsWith(DIST)) {
      res.writeHead(403)
      return res.end('Forbidden')
    }
    if (existsSync(filePath) && (await stat(filePath)).isFile()) {
      return await sendFile(res, filePath)
    }
    // SPA fallback
    return await sendFile(res, path.join(DIST, 'index.html'))
  } catch (err) {
    res.writeHead(500, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ error: String(err && err.message ? err.message : err) }))
  }
})

server.listen(PORT, HOST, () => {
  console.log(`Portfolio running at http://${HOST}:${PORT}`)
})
