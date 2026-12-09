import { ArrowUpRight, Clock3, Code2, Github, Linkedin, RefreshCw } from 'lucide-react'
import { CODING_PROFILES, PERSON } from '../data/profile'
import { hasSolved, solveSummary, type LiveStats } from '../lib/useStats'
import { SectionHeading } from './Reveal'

const socials = [
  { name: 'GitHub', href: PERSON.github, icon: Github },
  { name: 'LinkedIn', href: PERSON.linkedin, icon: Linkedin },
]

const dateFormat = new Intl.DateTimeFormat('en', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  timeZone: 'UTC', timeZoneName: 'short',
})

function UpdateTime({ stamp }: { stamp: string | null }) {
  const time = stamp ? Date.parse(stamp) : NaN
  return stamp && Number.isFinite(time)
    ? <time dateTime={stamp}>{dateFormat.format(time)}</time>
    : <span>Not available</span>
}

export function Profiles({ stats, loading, onRefresh }: {
  stats: LiveStats | null
  loading: boolean
  onRefresh: () => void
}) {
  const summary = solveSummary(stats)
  const status = !summary.count
    ? loading ? 'Loading counts' : 'Counts unavailable'
    : summary.complete ? 'Complete total' : 'Partial total'
  const cached = summary.count > 0 && (summary.stale || stats?.cached)
  const lc = stats?.leetcode, cf = stats?.codeforces, cc = stats?.codechef
  const profileDetails = {
    leetcode: lc?.easy != null && lc.medium != null && lc.hard != null ? `Easy ${lc.easy} · Medium ${lc.medium} · Hard ${lc.hard}` : null,
    codechef: cc?.rating != null ? `Rating ${cc.rating}${cc.stars ? ` · ${cc.stars}★` : ''}` : null,
    codeforces: cf?.rating != null ? `Rating ${cf.rating}${cf.rank ? ` · ${cf.rank}` : ''}` : null,
    gfg: null,
  }

  return (
    <section id="coding" aria-label="Coding profiles" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          kicker="competitive programming"
          title="The practice ledger."
          sub="Problems solved across four platforms. Open a profile to explore the underlying submissions."
        />

        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#111112]">
          <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="relative isolate flex flex-col overflow-hidden border-b border-white/10 bg-[#1b1613] p-6 sm:p-9 lg:border-r lg:border-b-0 lg:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,120,34,0.12),transparent_70%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute top-0 right-8 -z-10 h-12 w-16 bg-[repeating-linear-gradient(115deg,transparent_0_5px,rgba(255,140,68,0.3)_5px_6px)]" />
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.17em] text-orange-300">
                <Code2 className="h-4 w-4" aria-hidden="true" /> Combined tally
              </div>

              <div className="my-auto py-8 lg:py-12" role="status" aria-atomic="true">
                <div className="font-display text-[clamp(4.5rem,9vw,8rem)] leading-[0.9] font-bold tracking-[-0.075em] text-orange-400 tabular-nums">
                  {summary.label}
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">Problems solved</h3>
                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  <span className="font-medium text-white">{status}</span>
                  {' · '}{summary.count} of {CODING_PROFILES.length} platforms reporting
                  {cached && <span className="block text-orange-300">{summary.stale ? 'Includes last-known counts (cached).' : 'Showing cached counts.'}</span>}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> Last updated
                  </div>
                  <div className="mt-1.5 text-sm text-zinc-200" title="Oldest known update among the included counts">
                    <UpdateTime stamp={summary.updatedAt} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  title="The server reuses results checked in the last minute"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-zinc-100 hover:border-orange-400/60 focus-visible:outline-2 focus-visible:outline-orange-400 disabled:opacity-60"
                >
                  <RefreshCw aria-hidden="true" className={`h-3.5 w-3.5 text-orange-300 ${loading ? 'motion-safe:animate-spin' : ''}`} />
                  {loading ? 'Checking counts…' : 'Refresh counts'}
                </button>
              </div>
            </div>

            <div className="min-w-0 p-5 sm:p-8 lg:p-9">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                <h3 className="text-zinc-300">Platform index</h3>
                <span aria-hidden="true" className="text-orange-300">01 — 04</span>
              </div>
              <ul className="divide-y divide-white/10">
                {CODING_PROFILES.map((profile, index) => {
                  const source = stats?.[profile.id]
                  const total = source?.totalSolved
                  const hasCount = hasSolved(total)
                  const note = hasCount
                    ? (source?.stale || source?.error || stats?.cached ? 'Solved · cached' : 'Solved')
                    : loading ? 'Loading' : 'Unavailable'

                  return (
                    <li key={profile.id}>
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group -mx-2 grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 rounded-lg px-2 py-5 hover:bg-white/[0.045] focus-visible:outline-2 focus-visible:outline-orange-400 sm:gap-4"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span aria-hidden="true" className="hidden font-mono text-xs text-orange-300/80 sm:block">0{index + 1}</span>
                          <div className="min-w-0">
                            <div className="font-display text-lg font-semibold tracking-tight text-white group-hover:text-orange-300 sm:text-xl">{profile.name}</div>
                            <div className="mt-1 font-mono text-[11px] break-all text-zinc-400 sm:text-xs">@{profile.handle}</div>
                             {profileDetails[profile.id] && <div className="mt-1.5 text-xs text-zinc-400">{profileDetails[profile.id]}</div>}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-display text-2xl leading-none font-semibold text-zinc-100 tabular-nums">{hasCount ? total.toLocaleString('en') : '—'}</div>
                          <div className="mt-1.5 font-mono text-[10px] text-zinc-400">{note}</div>
                        </div>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-orange-300 sm:h-5 sm:w-5" />
                        <span className="sr-only">Open profile in a new tab</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-white/10 bg-black/20 px-6 py-3 sm:px-9">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Code &amp; connections</span>
            <div className="flex flex-wrap gap-x-5">
              {socials.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-zinc-200 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
                  <Icon aria-hidden="true" className="h-4 w-4" />{name}<ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-orange-300" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
