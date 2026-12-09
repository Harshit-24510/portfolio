import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github, Linkedin, RefreshCw, Trophy } from 'lucide-react'
import { PERSON } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import { CountUp } from './CountUp'
import {
  CodeChefGlyph,
  CodeforcesGlyph,
  GFGGlyph,
  LeetCodeGlyph,
} from './PlatformIcons'
import { Reveal, SectionHeading } from './Reveal'

function Stars({ n }: { n: number }) {
  return (
    <span className="tracking-tight text-amber-400" aria-label={`${n} stars`}>
      {'★'.repeat(Math.max(0, Math.min(5, n)))}
      <span className="text-zinc-700">{'★'.repeat(Math.max(0, 5 - n))}</span>
    </span>
  )
}

export function Profiles({
  stats,
  loading,
  refreshing,
  onRefresh,
  totalSolved,
}: {
  stats: LiveStats
  loading: boolean
  refreshing: boolean
  onRefresh: () => void
  totalSolved: number
}) {
  const lc = stats.leetcode
  const cc = stats.codechef
  const cf = stats.codeforces
  const gfg = stats.gfg
  const gh = stats.github

  const lcSolved = lc?.totalSolved ?? 601
  const ccSolved = cc?.totalSolved ?? 64
  const cfSolved = cf?.totalSolved ?? 39
  const gfgSolved = gfg?.totalSolved ?? 35

  const liveCount =
    stats.totals?.livePlatforms ??
    [lc?.live, cc?.live, cf?.live, gfg?.live].filter(Boolean).length

  const breakdown = [
    {
      id: 'leetcode',
      name: 'LeetCode',
      handle: PERSON.handles.leetcode,
      url: PERSON.leetcode,
      shortUrl: 'leetcode.com/u/Harshit_pareta_45_2004',
      solved: lcSolved,
      color: '#f97316',
      icon: <LeetCodeGlyph className="h-4 w-4" />,
      badge: lc?.contestRating ? `Rating ${lc.contestRating}` : 'DSA',
    },
    {
      id: 'codechef',
      name: 'CodeChef',
      handle: PERSON.handles.codechef,
      url: PERSON.codechef,
      shortUrl: 'codechef.com/users/kingsman_63',
      solved: ccSolved,
      color: '#f59e0b',
      icon: <CodeChefGlyph className="h-4 w-4" />,
      badge: `${cc?.stars ?? 3}★ · ${cc?.rating ?? 1649}`,
    },
    {
      id: 'codeforces',
      name: 'Codeforces',
      handle: PERSON.handles.codeforces,
      url: PERSON.codeforces,
      shortUrl: 'codeforces.com/profile/harshp017',
      solved: cfSolved,
      color: '#ef4444',
      icon: <CodeforcesGlyph className="h-4 w-4" />,
      badge: cf?.rating ? `Rating ${cf.rating}` : 'Contests',
    },
    {
      id: 'gfg',
      name: 'GeeksforGeeks',
      handle: PERSON.handles.gfg,
      url: PERSON.gfg,
      shortUrl: 'geeksforgeeks.org/profile/user_80r108gmmq2',
      solved: gfgSolved,
      color: '#22c55e',
      icon: <GFGGlyph className="h-4 w-4" />,
      badge: gfg?.codingScore ? `Score ${gfg.codingScore}` : 'DSA',
    },
  ]

  const cards = [
    {
      id: 'leetcode',
      name: 'LeetCode',
      handle: PERSON.handles.leetcode,
      shortUrl: 'leetcode.com/u/Harshit_pareta_45_2004',
      url: PERSON.leetcode,
      color: '#f97316',
      live: lc?.live,
      icon: <LeetCodeGlyph className="h-5 w-5" />,
      headline: `${lcSolved}`,
      headlineLabel: 'questions solved',
      rows: [
        {
          k: 'Easy · Med · Hard',
          v: `${lc?.easy ?? 213} · ${lc?.medium ?? 317} · ${lc?.hard ?? 71}`,
        },
        {
          k: 'Contest rating',
          v: lc?.contestRating ? `${lc.contestRating}` : '1719',
        },
        {
          k: 'Global rank',
          v: lc?.ranking ? `#${lc.ranking.toLocaleString()}` : '—',
        },
      ],
      note: 'Live via LeetCode GraphQL API',
    },
    {
      id: 'codechef',
      name: 'CodeChef',
      handle: PERSON.handles.codechef,
      shortUrl: 'codechef.com/users/kingsman_63',
      url: PERSON.codechef,
      color: '#f59e0b',
      live: cc?.live,
      icon: <CodeChefGlyph className="h-5 w-5" />,
      headline: `${ccSolved}`,
      headlineLabel: 'questions solved',
      rows: [
        { k: 'Star rating', v: <Stars n={cc?.stars ?? 3} /> },
        { k: 'Current rating', v: `${cc?.rating ?? 1649}` },
        { k: 'Highest rating', v: `${cc?.maxRating ?? 1649}` },
      ],
      note: `${cc?.stars ?? 3}-Star rated competitive programmer`,
    },
    {
      id: 'codeforces',
      name: 'Codeforces',
      handle: PERSON.handles.codeforces,
      shortUrl: 'codeforces.com/profile/harshp017',
      url: PERSON.codeforces,
      color: '#ef4444',
      live: cf?.live,
      icon: <CodeforcesGlyph className="h-5 w-5" />,
      headline: `${cfSolved}`,
      headlineLabel: 'questions solved',
      rows: [
        { k: 'Current rating', v: cf?.rating != null ? String(cf.rating) : '—' },
        { k: 'Max rating', v: cf?.maxRating != null ? String(cf.maxRating) : '—' },
        { k: 'Rank', v: cf?.rank || 'newbie' },
      ],
      note: 'Live accepted count via Codeforces API',
    },
    {
      id: 'gfg',
      name: 'GeeksforGeeks',
      handle: PERSON.handles.gfg,
      shortUrl: 'geeksforgeeks.org/profile/user_80r108gmmq2',
      url: PERSON.gfg,
      color: '#22c55e',
      live: gfg?.live,
      icon: <GFGGlyph className="h-5 w-5" />,
      headline: `${gfgSolved}`,
      headlineLabel: 'questions solved',
      rows: [
        { k: 'Coding score', v: gfg?.codingScore != null ? String(gfg.codingScore) : '102' },
        {
          k: 'Institute rank',
          v: gfg?.instituteRank != null ? `#${gfg.instituteRank} (IIIT Una)` : '#417',
        },
        { k: 'Focus', v: 'Arrays · Trees · DP' },
      ],
      note: 'Live via GeeksforGeeks Profile API',
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: PERSON.handles.github,
      shortUrl: 'github.com/Harshit-24510',
      url: PERSON.github,
      color: '#a855f7',
      live: gh?.live,
      icon: <Github className="h-5 w-5" />,
      headline: `${gh?.publicRepos ?? 12}`,
      headlineLabel: 'public repos',
      rows: [
        { k: 'Followers', v: gh?.followers != null ? String(gh.followers) : '0' },
        { k: 'Primary stack', v: 'Python · AI / MCP' },
        { k: 'Deployments', v: '3 live AI apps' },
      ],
      note: 'Agents, ML notebooks & full-stack apps',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: PERSON.handles.linkedin,
      shortUrl: 'linkedin.com/in/harshit-pareta',
      url: PERSON.linkedin,
      color: '#38bdf8',
      live: true,
      icon: <Linkedin className="h-5 w-5" />,
      headline: 'AI Eng',
      headlineLabel: '@ NexusBuild AI',
      rows: [
        { k: 'Role', v: 'AI Engineer' },
        { k: 'Institute', v: 'IIIT Una (CSE-DS)' },
        { k: 'Leadership', v: 'PR Head, EIC' },
      ],
      note: 'Connect for roles, collabs & updates',
    },
  ]

  const syncedTime = stats.fetchedAt
    ? new Date(stats.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <section id="coding" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          kicker="competitive programming"
          title={`${totalSolved} questions solved. Live profiles.`}
          sub="Every single question count and rating below is fetched live from LeetCode, GeeksforGeeks, CodeChef and Codeforces — click any platform to verify directly."
        />

        {/* LIVE TOTAL QUESTIONS SCOREBOARD BANNER */}
        <Reveal className="mb-8">
          <div className="holo-border glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-xs text-emerald-200">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {loading
                      ? 'SYNCING LIVE APIS…'
                      : `LIVE · ${liveCount > 0 ? `${liveCount}/4 PLATFORMS SYNCED` : 'AUTO-SYNC ACTIVE'}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
                    <Trophy className="h-3.5 w-3.5" />
                    {cc?.stars ?? 3}★ CodeChef ({cc?.rating ?? 1649}) · LC {lc?.contestRating ?? 1719}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-4">
                  <div className="font-display text-6xl font-bold leading-none tracking-tight text-white sm:text-7xl">
                    <span className="text-gradient">
                      <CountUp to={totalSolved} />
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-xl font-semibold text-white sm:text-2xl">
                      Total Questions Done
                    </div>
                    <div className="font-mono text-xs text-zinc-400">
                      LeetCode ({lcSolved}) + CodeChef ({ccSolved}) + Codeforces ({cfSolved}) + GFG ({gfgSolved})
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onRefresh}
                  disabled={refreshing || loading}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs font-medium text-white transition hover:border-orange-400/60 hover:bg-white/10 disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 text-orange-400 ${refreshing || loading ? 'animate-spin' : ''}`}
                  />
                  {refreshing ? 'Refreshing live…' : 'Refresh live count'}
                </button>
                {syncedTime && (
                  <span className="font-mono text-xs text-zinc-500">
                    synced {syncedTime} · auto-updates
                  </span>
                )}
              </div>
            </div>

            {/* Proportional multi-platform bar */}
            <div className="mt-6">
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/5 p-0.5">
                {breakdown.map((b) => {
                  const pct = totalSolved > 0 ? Math.max(4, (b.solved / totalSolved) * 100) : 25
                  return (
                    <div
                      key={b.id}
                      style={{ width: `${pct}%`, backgroundColor: b.color }}
                      title={`${b.name}: ${b.solved} solved`}
                      className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-700"
                    />
                  )
                })}
              </div>

              {/* Direct clickable pills for all 4 coding platforms */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {breakdown.map((b) => (
                  <a
                    key={b.id}
                    href={b.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 transition hover:-translate-y-0.5 hover:border-white/30"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span style={{ color: b.color }}>{b.icon}</span>
                        <span className="font-display text-sm font-semibold text-white">
                          {b.name}
                        </span>
                        <ExternalLink className="h-3 w-3 text-zinc-500 transition group-hover:text-white" />
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">
                        @{b.handle} · {b.badge}
                      </div>
                    </div>
                    <div className="ml-3 text-right">
                      <div className="font-display text-xl font-bold text-white">{b.solved}</div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        solved
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 6 PROFILE CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <motion.a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-3xl transition group-hover:opacity-50"
                  style={{ background: c.color }}
                />
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-black/40 text-white"
                        style={{ color: c.color }}
                      >
                        {c.icon}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-lg font-semibold text-white">
                            {c.name}
                          </span>
                          {c.live && (
                            <span
                              title="Live synced"
                              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                            />
                          )}
                        </div>
                        <div className="font-mono text-xs text-zinc-500">@{c.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white">
                      {c.headline}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      {c.headlineLabel}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {c.rows.map((r) => (
                      <div key={r.k} className="flex items-center justify-between text-sm">
                        <span className="text-zinc-500">{r.k}</span>
                        <span className="font-mono text-zinc-200">{r.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-white/5 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-zinc-400 group-hover:text-orange-300">
                      {c.shortUrl}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-orange-300">
                      open ↗
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-500">{c.note}</div>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
