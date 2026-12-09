import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { PERSON, PROJECTS } from '../data/profile'

type Action = { id: string; label: string; hint: string; run: () => void }

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  const actions: Action[] = useMemo(() => {
    const nav = (id: string, label: string): Action => ({
      id,
      label,
      hint: 'jump',
      run: () => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
      },
    })
    const ext = (id: string, label: string, url: string): Action => ({
      id,
      label,
      hint: 'open',
      run: () => window.open(url, '_blank', 'noopener'),
    })

    return [
      nav('#about', 'Go to About'),
      nav('#experience', 'Go to Experience'),
      nav('#projects', 'Go to Projects'),
      nav('#skills', 'Go to Skills'),
      nav('#coding', 'Go to Coding profiles'),
      nav('#terminal', 'Go to Terminal'),
      nav('#contact', 'Go to Contact'),
      ...PROJECTS.map((p) => ext(`demo-${p.id}`, `Live demo — ${p.title}`, p.demo as string)),
      ...PROJECTS.map((p) => ext(`code-${p.id}`, `Source code — ${p.title}`, p.github)),
      ext('codechef', 'CodeChef — kingsman_63 (3★)', PERSON.codechef),
      ext('leetcode', 'LeetCode profile', PERSON.leetcode),
      ext('codeforces', 'Codeforces profile', PERSON.codeforces),
      ext('gfg', 'GeeksforGeeks profile', PERSON.gfg),
      ext('github', 'GitHub — Harshit-24510', PERSON.github),
      ext('linkedin', 'LinkedIn — harshit-pareta', PERSON.linkedin),
      ext('resume', 'Open resume (PDF)', PERSON.resume),
      {
        id: 'copy-email',
        label: `Copy email — ${PERSON.email}`,
        hint: 'copy',
        run: () => navigator.clipboard?.writeText(PERSON.email),
      },
      {
        id: 'email',
        label: 'Send me an email',
        hint: 'mail',
        run: () => {
          window.location.href = `mailto:${PERSON.email}`
        },
      },
    ]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => setIndex(0), [query, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      }
      if (e.key === 'Enter' && filtered[index]) {
        e.preventDefault()
        filtered[index].run()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, index, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d14]/95 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-orange-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, demos, profiles…"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
              <button
                onClick={onClose}
                className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 text-zinc-400"
                aria-label="Close palette"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-3 py-6 text-center text-sm text-zinc-500">No results.</div>
              )}
              {filtered.map((a, i) => (
                <button
                  key={a.id}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => {
                    a.run()
                    onClose()
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    i === index ? 'bg-white/10 text-white' : 'text-zinc-300'
                  }`}
                >
                  <span className="truncate">{a.label}</span>
                  <span className="ml-3 flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {a.hint}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span>{filtered.length} actions</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
