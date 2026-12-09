import { setTimeout as delay } from 'node:timers/promises'

const LC = 'Harshit_pareta_45_2004'
const GFG = 'user_80r108gmmq2'
const CC = 'kingsman_63'
const CF = 'harshp017'
const GH = 'Harshit-24510'

function count(value, field) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error(`Missing or invalid ${field}`)
  return value
}

// The caller's signal covers both fetching headers and consuming the body, as
// well as every page of a paginated provider. No retries on blocks/rate limits.
async function request(url, signal, init = {}) {
  const res = await fetch(url, { ...init, signal })
  if (!res.ok) throw new Error(`Upstream returned HTTP ${res.status}`)
  return res
}

async function json(url, signal, init) {
  return (await request(url, signal, init)).json()
}

export function parseLeetCode(data) {
  if (data?.errors?.length) throw new Error('LeetCode returned a GraphQL error')
  const user = data?.data?.matchedUser
  if (user?.username !== LC) throw new Error('LeetCode profile not found')
  const rows = user.submitStatsGlobal?.acSubmissionNum
  if (!Array.isArray(rows)) throw new Error('LeetCode accepted counts missing')
  const accepted = Object.fromEntries(rows.map(({ difficulty, count }) => [difficulty, count]))
  return {
    username: user.username,
    ranking: user.profile?.ranking ?? null,
    totalSolved: count(accepted.All, 'LeetCode All accepted count'),
    easy: accepted.Easy ?? null,
    medium: accepted.Medium ?? null,
    hard: accepted.Hard ?? null,
  }
}

async function leetcode(signal) {
  return parseLeetCode(await json('https://leetcode.com/graphql', signal, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      query: `query userProfile($username: String!) {
        matchedUser(username: $username) {
          username profile { ranking }
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
      }`,
      variables: { username: LC },
    }),
  }))
}

export function parseGfg(html) {
  // The public profile embeds its props in Next.js Flight data, not in
  // __NEXT_DATA__ or a visible label. Decode JSON; never execute page scripts.
  const chunks = []
  for (const script of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    const push = script[1].trim().match(/^self\.__next_f\.push\((\[.*\])\);?$/s)
    if (!push) continue
    const [type, text] = JSON.parse(push[1])
    if (type === 1 && typeof text === 'string') chunks.push(text)
  }
  for (const row of chunks.join('').split('\n')) {
    if (!row.includes('"total_problems_solved"') || !/^[\da-f]+:\[/i.test(row)) continue
    const props = JSON.parse(row.slice(row.indexOf(':') + 1))[3]
    if (props?.username === GFG) {
      return { handle: GFG, totalSolved: count(props.articleCount?.total_problems_solved, 'GFG problems solved') }
    }
  }
  throw new Error('GFG profile solved count not found')
}

async function gfg(signal) {
  return parseGfg(await (await request(`https://www.geeksforgeeks.org/profile/${GFG}`, signal)).text())
}

export function parseCodeChef(html) {
  // Only the profile's total heading, not scores or the number of linked
  // practice/contest problems. Missing optional rating information stays null.
  const solved = html.match(/<h3\b[^>]*>\s*Total Problems Solved:\s*(\d+|\d{1,3}(?:,\d{3})+)\s*<\/h3>/i)
  if (!solved) throw new Error('CodeChef total problems solved not found')
  const rating = html.match(/<div\s+class=["']rating-number["'][^>]*>\s*(\d+)\s*</i)
  const highest = html.match(/Highest\s+Rating\s+(\d+)/i)
  const starsBlock = html.match(/<div\s+class=["']rating-star["'][^>]*>([\s\S]*?)<\/div>/i)
  return {
    handle: CC,
    totalSolved: count(Number(solved[1].replaceAll(',', '')), 'CodeChef problems solved'),
    rating: rating ? Number(rating[1]) : null,
    maxRating: highest ? Number(highest[1]) : null,
    stars: starsBlock?.[1].match(/&#9733;|★/g)?.length ?? null,
  }
}

async function codechef(signal) {
  return parseCodeChef(await (await request(`https://www.codechef.com/users/${CC}`, signal)).text())
}

function cfResult(data) {
  if (data?.status !== 'OK' || !Array.isArray(data.result)) throw new Error('Codeforces API request failed')
  return data.result
}

export async function countCodeforcesSolved(getPage, pageSize = 1000) {
  const solved = new Set()
  let lastId
  for (let from = 1; ; from += pageSize) {
    const rows = cfResult(await getPage(from, pageSize))
    for (const sub of rows) {
      if (!Number.isSafeInteger(sub?.id) || !sub.problem) throw new Error('Invalid Codeforces submission')
      if (sub.verdict !== 'OK') continue
      const { contestId, problemsetName, index } = sub.problem
      const scope = contestId ?? sub.contestId ?? problemsetName
      if (scope == null || typeof index !== 'string' || !index) throw new Error('Missing Codeforces problem identity')
      solved.add(JSON.stringify([scope, index]))
    }
    if (rows.length < pageSize) return solved.size
    if (rows.at(-1).id === lastId) throw new Error('Codeforces pagination did not advance')
    lastId = rows.at(-1).id
  }
}

async function codeforces(signal) {
  const base = 'https://codeforces.com/api'
  const [user] = cfResult(await json(`${base}/user.info?handles=${CF}`, signal))
  if (user?.handle !== CF) throw new Error('Codeforces profile not found')
  const totalSolved = await countCodeforcesSolved(async (from, size) => {
    // Pace user.info and successive user.status calls to respect the API limit.
    await delay(2100, undefined, { signal })
    return json(`${base}/user.status?handle=${CF}&from=${from}&count=${size}`, signal)
  })
  return {
    handle: user.handle,
    totalSolved,
    rating: user.rating ?? null,
    maxRating: user.maxRating ?? null,
    rank: user.rank ?? null,
    maxRank: user.maxRank ?? null,
    avatar: user.titlePhoto || user.avatar,
  }
}

async function github(signal) {
  const url = `https://api.github.com/users/${GH}`
  const init = { headers: { 'user-agent': 'harshit-portfolio', accept: 'application/vnd.github+json' } }
  const [user, repos] = await Promise.all([
    json(url, signal, init), json(`${url}/repos?per_page=100&sort=updated`, signal, init),
  ])
  if (user?.login !== GH || !Array.isArray(repos)) throw new Error('Invalid GitHub profile response')
  return {
    login: user.login,
    name: user.name,
    avatar: user.avatar_url,
    followers: count(user.followers, 'GitHub followers'),
    publicRepos: count(user.public_repos, 'GitHub public repositories'),
    repos: repos.filter((r) => !r.fork).map((r) => ({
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

export const providers = { leetcode, gfg, codechef, codeforces, github }
