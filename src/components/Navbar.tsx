import { useEffect, useState } from 'react'
import { Activity, ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { solveSummary, type LiveStats } from '../lib/useStats'

const links = [
  ['Overview', 'top'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Coding', 'coding'],
  ['Terminal', 'terminal'],
]
export function Navbar({
  onOpenPalette,
  stats,
}: {
  onOpenPalette: () => void
  stats: LiveStats | null
}) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState('top')
  const s = solveSummary(stats)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-8% 0px -55% 0px' },
    )
    for (const [, id] of links) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return (
    <header className="masthead">
      <div className="mast-inner">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="mast-brand"
          aria-label="Harshit Pareta — home"
        >
          <span className="mast-icon">
            h<span>/</span>p
          </span>
          <span>
            harshit<span className="mast-ext">.dev</span>
          </span>
        </a>
        <nav className="mast-links" aria-label="Portfolio sections">
          {links
            .filter(([, id]) => !['skills', 'terminal'].includes(id))
            .map(([l, id]) => (
              <a href={`#${id}`} className={active === id ? 'selected' : ''} key={id}>
                {l}
              </a>
            ))}
        </nav>
        <div className="mast-tools">
          <a
            href="#coding"
            className="mast-live"
            title={`${s.count}/4 coding profiles reported${s.stale ? ' · includes cached data' : ''}`}
          >
            <Activity size={14} />
            <span>
              {s.label} solved{s.stale ? ' · cached' : ''}
            </span>
          </a>
          <button
            className="mast-cmd"
            onClick={onOpenPalette}
            aria-label="Search this portfolio (Control or Command K)"
          >
            <Command size={14} /> K
          </button>
          <a href="#contact" className="mast-contact">
            Let’s talk <ArrowUpRight size={15} />
          </a>
          <button
            className="mast-menu"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mast-dropdown" aria-label="Mobile navigation">
          {[...links, ['Contact', 'contact']].map(([l, id]) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
              {l}
              <ArrowUpRight size={14} />
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false)
              onOpenPalette()
            }}
          >
            Search portfolio <Command size={14} />
          </button>
        </nav>
      )}
    </header>
  )
}
