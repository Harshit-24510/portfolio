import { Activity, ArrowUpRight, Radio } from 'lucide-react'
import { CODING_PROFILES } from '../data/profile'
import { hasSolved, solveSummary, type LiveStats } from '../lib/useStats'

const colors = { leetcode: '#f2ba56', gfg: '#7dd59c', codechef: '#d6bfa4', codeforces: '#89aef5' }

export function CodingBoard({ stats, loading }: { stats: LiveStats | null; loading: boolean }) {
  const s = solveSummary(stats)
  const state = loading
    ? 'Syncing'
    : !s.count
      ? 'Sources offline'
      : s.stale
        ? 'Last known'
        : !s.complete
          ? 'Partial sync'
          : 'Live sync'
  return (
    <section className="cp-board" aria-labelledby="board-title">
      <header className="cp-head">
        <div className="cp-title">
          <Activity size={21} />
          <h2 id="board-title">Coding activity</h2>
          <span className="cp-line" />
        </div>
        <div
          className="cp-status"
          title="Public profiles are checked every five minutes while the page is open"
        >
          <Radio size={14} /> <span>{state}</span>
          <i /> <span>05 MIN</span>
        </div>
      </header>
      <div className="cp-table">
        <a className="cp-total" href="#coding" title="See the breakdown, coverage and timestamps">
          <span className="cp-caption">
            {s.count && !s.complete ? 'Reported subtotal' : 'Total solved'}
          </span>
          <strong>{s.label}</strong>
          <small>
            {s.count} / 4 profiles <span>↗</span>
          </small>
        </a>
        {CODING_PROFILES.map((p) => {
          const source = stats?.[p.id],
            n = source?.totalSolved
          const known = hasSolved(n)
          const value = known ? n.toLocaleString() : '—'
          const hint = known
            ? source?.stale
              ? 'solved · cached'
              : 'solved'
            : loading
              ? 'syncing…'
              : 'unavailable'
          return (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="cp-cell"
              style={{ '--platform': colors[p.id] } as React.CSSProperties}
              aria-label={`${p.name}, ${value} ${hint}. Open ${p.handle}'s profile`}
            >
              <div className="cp-platform">
                <img src={`/platforms/${p.id}.svg`} alt="" width="21" height="21" />
                <span>{p.name}</span>
                <ArrowUpRight size={14} />
              </div>
              <div className="cp-score">
                <b>{value}</b>
                <span>{hint}</span>
              </div>
              <div className="cp-track" aria-hidden="true">
                <i style={{ width: `${known && s.value ? (n / s.value) * 100 : 0}%` }} />
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
