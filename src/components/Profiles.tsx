import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, RefreshCw, Trophy } from 'lucide-react'
import { PERSON, PROFILES } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import { CodeChefGlyph } from './Hero'
import { Reveal, SectionHeading } from './Reveal'

function Stars({ n }: { n: number }) {
  return (
    <span className="tracking-tight text-amber-400" aria-label={`${n} stars`}>
      {'★'.repeat(Math.max(0, Math.min(5, n)))}
      <span className="text-zinc-700">{'★'.repeat(Math.max(0, 5 - n))}</span>
    </span>
  )
}

export function Profiles({ stats, loading }: { stats: LiveStats | null; loading: boolean }) {
  const cf = stats?.codechef
  const lc = stats?.leetcode
  const cfv = stats?.codeforces
  const gh = stats?.github

  const live = !!(cf && !cf.error) || !!(lc && !lc.error) || !!(cfv && !cfv.error)

  const cards = [
    {
      id: 'codechef',
      name: 'CodeChef',
      handle: 'kingsman_63',
      url: PERSON.codechef,
      color: '#f59e0b',
      icon: <CodeChefGlyph className="h-5 w-5" />,
      headline: cf?.rating ? `${cf.rating}` : '3★',
      headlineLabel: cf?.rating ? 'current rating' : 'star rating',
      rows: [
        { k: 'Stars', v: <Stars n={cf?.stars ?? 3} /> },
        { k: 'Highest', v: cf?.maxRating ? String(cf.maxRating) : '—' },
      ],
      note: 'Rated contests · 3-Star',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      handle: 'Harshit_pareta_45_2004',
      url: PERSON.leetcode,
      color: '#f97316',
      icon: <span className="font-mono text-sm font-bold">LC</span>,
      headline: lc?.totalSolved ? `${lc.totalSolved}` : 'DSA',
      headlineLabel: lc?.totalSolved ? 'problems solved' : 'practice',
      rows: [
        { k: 'Easy', v: lc?.easy != null ? String(lc.easy) : '—' },
        { k: 'Medium', v: lc?.medium != null ? String(lc.medium) : '—' },
        { k: 'Hard', v: lc?.hard != null ? String(lc.hard) : '—' },
      ],
      note: lc?.ranking ? `Global rank #${lc.ranking.toLocaleString()}` : 'Contests + daily practice',
    },
    {
      id: 'codeforces',
      name: 'Codeforces',
      handle: 'harshp017',
      url: PERSON.codeforces,
      color: '#ef4444',
      icon: <span className="font-mono text-sm font-bold">CF</span>,
      headline: cfv?.rating ? `${cfv.rating}` : 'CF',
      headlineLabel: cfv?.rating ? 'rating' : 'contests',
      rows: [
        { k: 'Max rating', v: cfv?.maxRating ? String(cfv.maxRating) : '—' },
        { k: 'Rank', v: cfv?.rank ? cfv.rank : '—' },
      ],
      note: cfv?.maxRank ? `Peak rank: ${cfv.maxRank}` : 'Rated rounds',
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: 'Harshit-24510',
      url: PERSON.github,
      color: '#a855f7',
      icon: <Github className="h-5 w-5" />,
      headline: gh?.publicRepos ? `${gh.publicRepos}` : '11',
      headlineLabel: 'public repos',
      rows: [
        { k: 'Followers', v: gh?.followers != null ? String(gh.followers) : '—' },
        { k: 'Focus', v: 'Python / AI' },
      ],
      note: 'Agents, ML notebooks, Streamlit apps',
    },
    {
      id: 'gfg',
      name: 'GeeksforGeeks',
      handle: 'user_80r108gmmq2',
      url: PERSON.gfg,
      color: '#22c55e',
      icon: <span className="font-mono text-sm font-bold">GFG</span>,
      headline: 'DSA',
      headlineLabel: 'practice profile',
      rows: [{ k: 'Focus', v: 'Arrays · Trees · DP' }],
      note: 'Problem of the day + interview prep',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'in/harshit-pareta',
      url: PERSON.linkedin,
      color: '#38bdf8',
      icon: <Linkedin className="h-5 w-5" />,
      headline: 'in',
      headlineLabel: 'connect with me',
      rows: [{ k: 'Role', v: 'AI Engineer' }],
      note: 'Updates, posts and referrals',
    },
  ]

  return (
    <section id="coding" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          kicker="competitive programming"
          title="550+ problems. Live profiles."
          sub="Click any card to open the real profile. Numbers refresh from public APIs through this site’s server — no screenshots."
        />

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
            <span
              className={`h-2 w-2 rounded-full ${
                loading ? 'animate-pulse bg-amber-400' : live ? 'bg-emerald-400' : 'bg-zinc-500'
              }`}
            />
            {loading ? 'syncing live stats…' : live ? 'live stats synced' : 'showing cached profile data'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            refreshes every 30 min
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 font-mono text-xs text-amber-300">
            <Trophy className="h-3.5 w-3.5" />
            3★ CodeChef
          </span>
        </div>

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
                        <div className="font-display text-lg font-semibold text-white">
                          {c.name}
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

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">{c.note}</span>
                  <span className="font-mono text-[11px] text-orange-300 opacity-0 transition group-hover:opacity-100">
                    open ↗
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>

        {/* quick links row */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PROFILES.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:border-orange-400/50 hover:text-white"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                {p.name}
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
