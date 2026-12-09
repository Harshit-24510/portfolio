import assert from 'node:assert/strict'
import { test } from 'node:test'
import { countCodeforcesSolved, parseCodeChef, parseGfg, parseLeetCode } from './providers.mjs'
import { createStatsGetter } from './stats.mjs'

test('LeetCode: matched user All accepted count, never a sum or a missing zero', () => {
  const rows = [{ difficulty: 'Easy', count: 9 }]
  const data = { data: { matchedUser: { username: 'Harshit_pareta_45_2004', submitStatsGlobal: { acSubmissionNum: rows } } } }
  assert.throws(() => parseLeetCode(data), /All accepted/)
  rows.push({ difficulty: 'All', count: 0 })
  assert.equal(parseLeetCode(data).totalSolved, 0)
  assert.throws(() => parseLeetCode({ ...data, errors: [{ message: 'restricted' }] }), /GraphQL/)
  assert.throws(() => parseLeetCode({ data: { matchedUser: null } }), /not found/)
})

function gfgFlight(props) {
  const row = `a:${JSON.stringify(['$', '$L2e', null, props])}\n`
  return [row.slice(0, 60), row.slice(60)]
    .map((chunk) => `<script>self.__next_f.push(${JSON.stringify([1, chunk])})</script>`).join('')
}

test('GFG: decode streamed profile props; ignore scores and other profiles', () => {
  const props = { username: 'user_80r108gmmq2', articleCount: { score: 102, total_problems_solved: 35 } }
  const unrelated = gfgFlight({ ...props, username: 'someone_else' })
  assert.equal(parseGfg(unrelated + gfgFlight(props)).totalSolved, 35)
  props.articleCount.total_problems_solved = 0
  assert.equal(parseGfg(gfgFlight(props)).totalSolved, 0)
  delete props.articleCount.total_problems_solved
  assert.throws(() => parseGfg(unrelated + gfgFlight(props)), /not found/)
  assert.throws(() => parseGfg('<html>Verify your browser</html>'), /not found/)
})

test('CodeChef: total heading only; parse real rating/star format', () => {
  const html = `<h3>Problems Solved: 111</h3><h3>Total Problems Solved: 1,023</h3>
    <div class="rating-number"> 1649 </div><div class="rating-star"><span>&#9733;</span><span>&#9733;</span></div>
    <small>(Highest Rating 1650)</small>`
  assert.deepEqual(parseCodeChef(html), { handle: 'kingsman_63', totalSolved: 1023, rating: 1649, maxRating: 1650, stars: 2 })
  const zero = parseCodeChef('<h3>Total Problems Solved: 0</h3>')
  assert.equal(zero.totalSolved, 0)
  assert.equal(zero.stars, null)
  assert.throws(() => parseCodeChef('<h3>Highest Rating 1649</h3>'), /not found/)
})

const ok = (result) => ({ status: 'OK', result })
const sub = (id, contestId, index, verdict = 'OK') => ({ id, problem: { contestId, index }, verdict })

test('Codeforces: page until exhausted, deduplicate by problem, filter non-OK', async () => {
  const submissions = [sub(8, 1, 'A'), sub(7, 2, 'A'), sub(6, 1, 'A'), sub(5, 3, 'B', 'WRONG_ANSWER')]
  const offsets = []
  const n = await countCodeforcesSolved(async (from, size) => {
    offsets.push(from)
    return ok(submissions.slice(from - 1, from - 1 + size))
  }, 2)
  assert.deepEqual(offsets, [1, 3, 5])
  assert.equal(n, 2)
  assert.equal(await countCodeforcesSolved(async () => ok([])), 0)
})

test('Codeforces: fail instead of returning a partial or malformed total', async () => {
  const page = ok([sub(1, 1, 'A')])
  await assert.rejects(countCodeforcesSolved(async (from) => from === 1 ? page : { status: 'FAILED' }, 1), /failed/)
  await assert.rejects(countCodeforcesSolved(async () => page, 1), /advance/)
  await assert.rejects(countCodeforcesSolved(async () => ok([sub(1, undefined, 'A')])), /identity/)
})

test('stats: concurrent refresh is single flight; five-minute cache includes failed attempts', async () => {
  let time = 0, calls = 0
  const get = createStatsGetter({
    now: () => time,
    sources: {
      leetcode: () => {
        calls++
        if (calls === 2) throw new Error('429')
        return { totalSolved: calls === 1 ? 0 : 3, ranking: 10 }
      },
      gfg: () => ({ totalSolved: calls + 4 }),
    },
  })
  const [first, concurrent] = await Promise.all([get(), get()])
  assert.equal(calls, 1)
  assert.deepEqual(first, concurrent)
  assert.deepEqual(first.leetcode, { totalSolved: 0, ranking: 10, stale: false, updatedAt: new Date(0).toISOString() })
  time = 299_999
  assert.equal((await get()).cached, true)
  time++
  const failed = await get()
  assert.equal(calls, 2)
  assert.deepEqual(failed.leetcode, { ...first.leetcode, stale: true, error: '429' })
  assert.deepEqual(failed.gfg, { totalSolved: 6, stale: false, updatedAt: new Date(time).toISOString() })
  time++
  assert.equal((await get()).cached, true)
  assert.equal(calls, 2)
  time += 300_000
  const recovered = await get()
  assert.equal(recovered.leetcode.error, undefined)
  assert.equal(recovered.leetcode.stale, false)
  assert.equal(recovered.leetcode.totalSolved, 3)
})

test('stats: manual refresh can skip the default cache but is limited to once per minute', async () => {
  let time = 0, calls = 0
  const get = createStatsGetter({
    now: () => time,
    sources: { leetcode: () => ({ totalSolved: ++calls }) },
  })
  assert.equal((await get()).leetcode.totalSolved, 1)
  time = 59_999
  assert.equal((await get({ refresh: true })).cached, true)
  time = 60_000
  const [manual, automatic] = await Promise.all([get({ refresh: true }), get()])
  assert.equal(manual.leetcode.totalSolved, 2)
  assert.deepEqual(manual, automatic)
  assert.equal((await get({ refresh: true })).cached, true)
  assert.equal(calls, 2)
})

test('stats: deadline aborts provider, preserves dated seed; unknown count is null', async () => {
  const seed = { totalSolved: 1, stale: true, updatedAt: '2025-01-02T03:04:05.000Z' }
  let seenSignal
  const get = createStatsGetter({
    snapshot: { leetcode: seed }, timeoutMs: 15,
    sources: {
      leetcode: (signal) => { seenSignal = signal; return new Promise(() => {}) },
      gfg: () => ({ totalSolved: null }),
      github: () => ({ error: 'blocked' }),
    },
  })
  const result = await get()
  assert.equal(seenSignal.aborted, true)
  assert.deepEqual(result.leetcode, { ...seed, error: 'Upstream request timed out' })
  assert.equal(result.gfg.totalSolved, null)
  assert.equal(result.gfg.updatedAt, undefined)
  assert.match(result.gfg.error, /invalid/)
  assert.deepEqual(result.github, { stale: true, error: 'blocked' })
})
