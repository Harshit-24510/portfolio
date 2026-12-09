/**
 * Shared live coding-profile & GitHub stats fetcher.
 * Used by:
 *   - server.mjs        (Node production server / Render / Railway)
 *   - api/stats.js      (Vercel Serverless Function)
 *   - vite.config.ts    (Local Vite dev server middleware)
 *
 * Edit HANDLES below if any username ever changes.
 */

export const HANDLES = {
  github: 'Harshit-24510',
  leetcode: 'Harshit_pareta_45_2004',
  codechef: 'kingsman_63',
  codeforces: 'harshp017',
  gfg: 'user_80r108gmmq2',
}

export const PROFILE_URLS = {
  github: `https://github.com/${HANDLES.github}`,
  leetcode: `https://leetcode.com/u/${HANDLES.leetcode}/`,
  codechef: `https://www.codechef.com/users/${HANDLES.codechef}`,
  codeforces: `https://codeforces.com/profile/${HANDLES.codeforces}`,
  gfg: `https://www.geeksforgeeks.org/profile/${HANDLES.gfg}`,
}

/**
 * Verified baseline snapshot — used ONLY as an emergency per-platform fallback
 * if an upstream site temporarily blocks or times out on a cold start.
 */
const FALLBACK = {
  leetcode: {
    username: HANDLES.leetcode,
    url: PROFILE_URLS.leetcode,
    ranking: 149608,
    contestRating: 1719,
    attendedContests: 3,
    totalSolved: 601,
    easy: 213,
    medium: 317,
    hard: 71,
  },
  codechef: {
    handle: HANDLES.codechef,
    url: PROFILE_URLS.codechef,
    rating: 1649,
    maxRating: 1649,
    stars: 3,
    totalSolved: 64,
  },
  codeforces: {
    handle: HANDLES.codeforces,
    url: PROFILE_URLS.codeforces,
    rating: 678,
    maxRating: 678,
    rank: 'newbie',
    maxRank: 'newbie',
    totalSolved: 39,
  },
  gfg: {
    handle: HANDLES.gfg,
    url: PROFILE_URLS.gfg,
    totalSolved: 35,
    codingScore: 102,
    instituteRank: 417,
  },
  github: {
    login: HANDLES.github,
    name: 'Harshit Pareta',
    followers: 0,
    publicRepos: 12,
    repos: [],
  },
}

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

async function fetchWithTimeout(url, init = {}, ms = 9500) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  try {
    const res = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { 'user-agent': UA, accept: '*/*', ...(init.headers || {}) },
    })
    if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
    return res
  } finally {
    clearTimeout(timer)
  }
}

async function fetchGithub() {
  const [userRes, repoRes] = await Promise.all([
    fetchWithTimeout(`https://api.github.com/users/${HANDLES.github}`, {
      headers: { accept: 'application/vnd.github+json' },
    }),
    fetchWithTimeout(
      `https://api.github.com/users/${HANDLES.github}/repos?per_page=100&sort=updated`,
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
    live: true,
  }
}

async function fetchLeetCode() {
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
        userContestRanking(username: $username) {
          rating
          attendedContestsCount
        }
      }`,
      variables: { username: HANDLES.leetcode },
    }),
  })
  const json = await res.json()
  const m = json?.data?.matchedUser
  if (!m) throw new Error('leetcode: user not found')
  const byDiff = {}
  for (const s of m.submitStatsGlobal?.acSubmissionNum || []) {
    byDiff[s.difficulty] = s.count
  }
  const cr = json?.data?.userContestRanking
  return {
    username: m.username,
    url: PROFILE_URLS.leetcode,
    ranking: m.profile?.ranking ?? null,
    contestRating: cr?.rating ? Math.round(cr.rating) : null,
    attendedContests: cr?.attendedContestsCount ?? null,
    totalSolved: typeof byDiff['All'] === 'number' ? byDiff['All'] : FALLBACK.leetcode.totalSolved,
    easy: byDiff['Easy'] ?? null,
    medium: byDiff['Medium'] ?? null,
    hard: byDiff['Hard'] ?? null,
    live: true,
  }
}

async function fetchCodeforces() {
  const [infoRes, statusRes] = await Promise.all([
    fetchWithTimeout(`https://codeforces.com/api/user.info?handles=${HANDLES.codeforces}`),
    fetchWithTimeout(
      `https://codeforces.com/api/user.status?handle=${HANDLES.codeforces}&from=1&count=10000`,
    ),
  ])
  const infoJson = await infoRes.json()
  if (infoJson.status !== 'OK') throw new Error('codeforces user.info failed')
  const u = infoJson.result[0]

  let totalSolved = FALLBACK.codeforces.totalSolved
  try {
    const statusJson = await statusRes.json()
    if (statusJson.status === 'OK' && Array.isArray(statusJson.result)) {
      const unique = new Set()
      for (const sub of statusJson.result) {
        if (sub.verdict === 'OK' && sub.problem) {
          const key = `${sub.problem.contestId || sub.problem.problemsetName || 'p'}-${sub.problem.index || ''}-${sub.problem.name || ''}`
          unique.add(key)
        }
      }
      totalSolved = unique.size
    }
  } catch {
    // keep fallback solved count if submissions endpoint fails
  }

  return {
    handle: u.handle || HANDLES.codeforces,
    url: PROFILE_URLS.codeforces,
    rating: u.rating ?? null,
    maxRating: u.maxRating ?? null,
    rank: u.rank ?? null,
    maxRank: u.maxRank ?? null,
    avatar: u.titlePhoto || u.photoUrl || null,
    totalSolved,
    live: true,
  }
}

async function fetchCodeChef() {
  const res = await fetchWithTimeout(PROFILE_URLS.codechef)
  const html = await res.text()

  const ratingMatch =
    html.match(/class=["']rating-number["'][^>]*>\s*(\d+)/i) ||
    html.match(/rating-number[^0-9]{0,50}(\d{3,4})/i)
  const maxMatch = html.match(/Highest\s*Rating[^0-9]{0,40}(\d{3,4})/i)
  const starDiv = html.match(/class=["']rating-star["'][^>]*>([\s\S]*?)<\/div>/i)
  const starSpans = starDiv ? (starDiv[1].match(/<span/gi) || []).length : 0
  const starText = html.match(/(\d)\s*★|(\d)-star/i)

  const solvedMatch =
    html.match(/Total\s*Problems\s*Solved\s*:\s*(\d+)/i) ||
    html.match(/Problems\s*Solved[^0-9]{0,30}(\d+)/i) ||
    html.match(/Fully\s*Solved\s*\(\s*(\d+)\s*\)/i)

  const stars =
    starSpans > 0
      ? starSpans
      : starText
        ? Number(starText[1] || starText[2])
        : FALLBACK.codechef.stars

  return {
    handle: HANDLES.codechef,
    url: PROFILE_URLS.codechef,
    rating: ratingMatch ? Number(ratingMatch[1]) : FALLBACK.codechef.rating,
    maxRating: maxMatch ? Number(maxMatch[1]) : FALLBACK.codechef.maxRating,
    stars,
    totalSolved: solvedMatch ? Number(solvedMatch[1]) : FALLBACK.codechef.totalSolved,
    live: Boolean(ratingMatch || solvedMatch),
  }
}

async function fetchGFG() {
  // Primary: official GeeksforGeeks profile JSON endpoint
  try {
    const res = await fetchWithTimeout(
      `https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=${HANDLES.gfg}`,
    )
    const json = await res.json()
    const d = json?.data
    if (d && typeof d.total_problems_solved === 'number') {
      return {
        handle: HANDLES.gfg,
        url: PROFILE_URLS.gfg,
        totalSolved: d.total_problems_solved,
        codingScore: d.score ?? null,
        instituteRank: d.institute_rank ?? null,
        instituteName: d.institute_name ?? null,
        live: true,
      }
    }
  } catch {
    // Fall through to HTML scrape
  }

  // Secondary: scrape embedded Next.js payload on public profile page
  const res = await fetchWithTimeout(PROFILE_URLS.gfg)
  const html = await res.text()
  const solvedMatch = html.match(/total_problems_solved\\?":\s*(\d+)/i)
  const scoreMatch = html.match(/\\?"score\\?":\s*(\d+)/i)
  const rankMatch = html.match(/institute_rank\\?":\s*(\d+)/i)
  if (!solvedMatch) throw new Error('gfg: could not parse solved count')

  return {
    handle: HANDLES.gfg,
    url: PROFILE_URLS.gfg,
    totalSolved: Number(solvedMatch[1]),
    codingScore: scoreMatch ? Number(scoreMatch[1]) : null,
    instituteRank: rankMatch ? Number(rankMatch[1]) : null,
    live: true,
  }
}

/* --------------------- cache + per-platform resilience --------------------- */

const lastGood = {
  github: null,
  leetcode: null,
  codechef: null,
  codeforces: null,
  gfg: null,
}

let cache = { at: 0, data: null }
const TTL_MS = 5 * 60 * 1000 // 5 minutes
const MIN_FORCE_GAP_MS = 8 * 1000

async function withFallback(key, fn) {
  try {
    const fresh = await fn()
    lastGood[key] = fresh
    return fresh
  } catch (err) {
    const prev = lastGood[key] || FALLBACK[key]
    return {
      ...prev,
      live: false,
      fallback: true,
      error: String(err && err.message ? err.message : err),
    }
  }
}

export async function getStats({ force = false } = {}) {
  const now = Date.now()
  if (cache.data) {
    const age = now - cache.at
    if (!force && age < TTL_MS) {
      return { ...cache.data, cached: true }
    }
    if (force && age < MIN_FORCE_GAP_MS) {
      return { ...cache.data, cached: true }
    }
  }

  const [github, leetcode, codechef, codeforces, gfg] = await Promise.all([
    withFallback('github', fetchGithub),
    withFallback('leetcode', fetchLeetCode),
    withFallback('codechef', fetchCodeChef),
    withFallback('codeforces', fetchCodeforces),
    withFallback('gfg', fetchGFG),
  ])

  const lcSolved = Number(leetcode?.totalSolved ?? 0)
  const ccSolved = Number(codechef?.totalSolved ?? 0)
  const cfSolved = Number(codeforces?.totalSolved ?? 0)
  const gfgSolved = Number(gfg?.totalSolved ?? 0)
  const totalSolved = lcSolved + ccSolved + cfSolved + gfgSolved
  const livePlatforms = [leetcode, codechef, codeforces, gfg].filter((p) => p?.live).length

  const data = {
    github,
    leetcode,
    codechef,
    codeforces,
    gfg,
    totals: {
      totalSolved,
      breakdown: {
        leetcode: lcSolved,
        codechef: ccSolved,
        codeforces: cfSolved,
        gfg: gfgSolved,
      },
      livePlatforms,
      totalPlatforms: 4,
    },
    fetchedAt: new Date().toISOString(),
    cached: false,
  }

  cache = { at: Date.now(), data }
  return data
}
