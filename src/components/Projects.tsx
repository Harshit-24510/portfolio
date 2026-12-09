import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Eye,
  ExternalLink,
  FolderGit2,
  Github,
  Loader2,
  Star,
  X,
} from 'lucide-react'
import { PROJECTS, type Project } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import { Reveal, SectionHeading } from './Reveal'
import { TiltCard } from './TiltCard'

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c12] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-base">
              {project.emoji}
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-semibold text-white sm:text-base">
                {project.title}
              </div>
              <div className="truncate font-mono text-[11px] text-zinc-500">{project.demo}</div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-3.5 py-1.5 text-xs font-semibold text-black"
            >
              Open full app
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 transition hover:text-white"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-black">
          {loading && !failed && (
            <div className="absolute inset-0 z-10 grid place-items-center bg-[#0a0c12]">
              <div className="flex flex-col items-center gap-3 font-mono text-xs text-zinc-400">
                <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
                booting the live app…
              </div>
            </div>
          )}
          {failed ? (
            <div className="grid h-full place-items-center p-8 text-center">
              <div>
                <div className="font-display text-xl font-semibold text-white">
                  The app blocked the embedded preview
                </div>
                <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                  Streamlit apps sometimes refuse to run inside a frame. Open it directly — it runs
                  live.
                </p>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-black"
                >
                  Launch live demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <iframe
              src={project.demo}
              title={project.title}
              className="h-full w-full border-0"
              onLoad={() => setLoading(false)}
              onError={() => setFailed(true)}
              allow="clipboard-write; microphone"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects({ stats }: { stats: LiveStats | null }) {
  const [active, setActive] = useState<Project | null>(null)
  const [filter, setFilter] = useState<string>('All')

  const tags = ['All', 'AI / LLM', 'ML', 'Automation']
  const tagOf = (p: Project) =>
    p.id === 'langgraph' ? 'AI / LLM' : p.id === 'movies' ? 'ML' : 'Automation'
  const visible = PROJECTS.filter((p) => filter === 'All' || tagOf(p) === filter)

  const repos = (stats?.github?.repos || [])
    .filter((r) => !PROJECTS.some((p) => p.github.endsWith('/' + r.name)))
    .slice(0, 6)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          kicker="projects"
          title="Live demos. Real code. No mockups."
          sub="Every project below is deployed and clickable — preview it right here, or open the repo and read the source."
        />

        <div className="mb-8 flex flex-wrap items-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                filter === t
                  ? 'border-orange-400/60 bg-orange-500/15 text-orange-200'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <TiltCard className="glass group rounded-3xl p-6 sm:p-8" intensity={4}>
                <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${p.accent} text-xl shadow-lg`}
                      >
                        {p.emoji}
                      </span>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                          {p.date}
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                          {p.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-zinc-300">{p.description}</p>

                    <ul className="mt-5 space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-sm text-zinc-400">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-pink-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                    <div className="grid grid-cols-3 gap-3">
                      {p.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-white/10 bg-black/30 p-3.5 text-center"
                        >
                          <div className="font-display text-base font-bold text-white sm:text-lg">
                            {m.value}
                          </div>
                          <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* fake browser bar with live link */}
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                        <span className="ml-2 truncate font-mono text-[10px] text-zinc-500">
                          {p.demo?.replace('https://', '')}
                        </span>
                      </div>
                      <button
                        onClick={() => setActive(p)}
                        className="group/preview relative block h-40 w-full overflow-hidden text-left"
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-25 transition duration-500 group-hover/preview:opacity-40`}
                        />
                        <div className="absolute inset-0 bg-grid opacity-60" />
                        <div className="absolute inset-0 grid place-items-center">
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition group-hover/preview:scale-105">
                            <Eye className="h-3.5 w-3.5 text-orange-400" />
                            Launch live preview
                          </span>
                        </div>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110"
                      >
                        Live demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        onClick={() => setActive(p)}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-orange-400/60"
                      >
                        <Eye className="h-4 w-4 text-orange-400" />
                        Preview
                      </button>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-orange-400/60"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* more repos */}
        {repos.length > 0 && (
          <Reveal className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
                <FolderGit2 className="h-3.5 w-3.5 text-orange-400" />
                more from github
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                  live api
                </span>
              </div>
              <a
                href={`https://github.com/Harshit-24510?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-zinc-400 transition hover:text-orange-300"
              >
                all repositories ↗
              </a>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-orange-400/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-sm text-white">
                        <Code2 className="h-4 w-4 text-orange-400" />
                        <span className="truncate">{r.name}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:text-orange-400" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
                      {r.description || 'Source code and experiments.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-zinc-500">
                    {r.language && <span>{r.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {r.stars}
                    </span>
                    <span>{new Date(r.updatedAt).toLocaleDateString()}</span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
