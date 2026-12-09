import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { PERSON } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import {
  CodeChefGlyph,
  CodeforcesGlyph,
  GFGGlyph,
  LeetCodeGlyph,
} from './PlatformIcons'
import { ThreeBackground } from './ThreeBackground'
import { TiltCard } from './TiltCard'

export { CodeChefGlyph }

function Typewriter({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index % roles.length]
    const speed = deleting ? 26 : 52
    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1500)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % roles.length)
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
      }
    }, speed)
    return () => clearTimeout(timer)
  }, [text, deleting, index, roles])

  return (
    <span className="font-mono text-sm text-orange-300 sm:text-base">
      {text}
      <span className="animate-caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-orange-400" />
    </span>
  )
}

const SOCIALS = [
  { label: 'GitHub', href: PERSON.github, icon: Github },
  { label: 'LinkedIn', href: PERSON.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${PERSON.email}`, icon: Mail },
]

export function Hero({ stats, totalSolved }: { stats: LiveStats; totalSolved: number }) {
  const name = PERSON.name.toUpperCase()

  const lcSolved = stats.leetcode?.totalSolved ?? 601
  const gfgSolved = stats.gfg?.totalSolved ?? 35
  const ccSolved = stats.codechef?.totalSolved ?? 64
  const ccRating = stats.codechef?.rating ?? 1649
  const ccStars = stats.codechef?.stars ?? 3
  const cfSolved = stats.codeforces?.totalSolved ?? 39

  const roles = useMemo(
    () => [
      'AI Engineer @ NexusBuild AI',
      'LangGraph + MCP Agent Builder',
      `${totalSolved} DSA Problems Solved (Live)`,
      `${ccStars}★ CodeChef (${ccRating}) · LC ${stats.leetcode?.contestRating ?? 1719}`,
      'FastAPI · Docker · AWS · ML',
    ],
    [totalSolved, ccStars, ccRating, stats.leetcode?.contestRating],
  )

  const codingLinks = [
    {
      name: 'LeetCode',
      href: PERSON.leetcode,
      stat: `${lcSolved} solved`,
      color: 'text-orange-400',
      border: 'hover:border-orange-400/60',
      bg: 'bg-orange-500/10 border-orange-500/25',
      icon: <LeetCodeGlyph className="h-4 w-4 text-orange-400" />,
    },
    {
      name: 'GeeksforGeeks',
      href: PERSON.gfg,
      stat: `${gfgSolved} solved`,
      color: 'text-emerald-400',
      border: 'hover:border-emerald-400/60',
      bg: 'bg-emerald-500/10 border-emerald-500/25',
      icon: <GFGGlyph className="h-4 w-4 text-emerald-400" />,
    },
    {
      name: 'CodeChef',
      href: PERSON.codechef,
      stat: `${ccStars}★ · ${ccSolved} solved`,
      color: 'text-amber-400',
      border: 'hover:border-amber-400/60',
      bg: 'bg-amber-500/10 border-amber-500/25',
      icon: <CodeChefGlyph className="h-4 w-4 text-amber-400" />,
    },
    {
      name: 'Codeforces',
      href: PERSON.codeforces,
      stat: `${cfSolved} solved`,
      color: 'text-rose-400',
      border: 'hover:border-rose-400/60',
      bg: 'bg-rose-500/10 border-rose-500/25',
      icon: <CodeforcesGlyph className="h-4 w-4 text-rose-400" />,
    },
  ]

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-28 pb-20 md:pt-36">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <ThreeBackground className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-orange-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* left */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-zinc-300">
                Open to AI / ML roles · <span className="text-white">{PERSON.company}</span>
              </span>
            </div>

            <a
              href="#coding"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-200 backdrop-blur-md transition hover:border-emerald-400/60 hover:bg-emerald-500/15"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                LIVE: <strong className="text-white">{totalSolved}</strong> questions solved
              </span>
            </a>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[clamp(2.9rem,9.2vw,7.2rem)] font-bold leading-[0.92] tracking-[-0.04em] text-white"
            aria-label={PERSON.name}
          >
            {name.split(' ').map((word, wi) => (
              <span key={word} className="block">
                {word.split('').map((ch, i) => (
                  <span
                    key={`${ch}-${i}`}
                    className={`inline-block transition-transform duration-300 hover:-translate-y-2 hover:text-orange-400 ${
                      wi === 1 ? 'text-gradient' : ''
                    }`}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1">
              <Terminal className="h-3.5 w-3.5 text-orange-400" />
              <Typewriter roles={roles} />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            I build <span className="text-white">agentic AI systems</span> — LangGraph state
            machines, MCP tool servers, RAG pipelines and the FastAPI services that put them in
            production. Competitive programmer with{' '}
            <a href="#coding" className="font-semibold text-white underline decoration-orange-400/60 underline-offset-4 hover:text-orange-300">
              {totalSolved} problems solved live
            </a>{' '}
            and a <span className="text-white">{ccStars}★ CodeChef ({ccRating})</span> rating.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_40px_-8px_rgba(255,122,24,0.9)] transition hover:brightness-110"
            >
              Explore live projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PERSON.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-orange-400/60 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-orange-400" />
              Resume
            </a>
            <a
              href="#coding"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-emerald-400/60 hover:bg-white/10"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live DSA Scoreboard
            </a>
          </motion.div>

          {/* Direct Coding Profile Links right in Hero: LeetCode, GFG, CodeChef, Codeforces */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.63, duration: 0.6 }}
            className="mt-6"
          >
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Coding Profiles · Live Solved ({totalSolved} Total)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              {codingLinks.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group inline-flex items-center justify-between gap-2.5 rounded-2xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/[0.08] ${p.border}`}
                >
                  <span className="flex items-center gap-2">
                    {p.icon}
                    <span className="text-xs font-semibold text-white sm:text-sm">{p.name}</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] ${p.bg} ${p.color}`}
                  >
                    {p.stat}
                    <ExternalLink className="h-2.5 w-2.5 opacity-75 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-orange-400" />
              {PERSON.location}
            </div>
          </motion.div>
        </div>

        {/* right — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-orange-500/25 via-pink-500/20 to-cyan-400/20 blur-2xl" />
          <TiltCard className="holo-border rounded-[2rem] border border-white/10 bg-zinc-950/70 p-3 backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={PERSON.photo}
                alt="Harshit Pareta"
                className="h-[420px] w-full object-cover object-top sm:h-[470px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-orange-300">
                  <Sparkles className="h-3 w-3" />
                  {PERSON.role}
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {PERSON.name}
                </div>
                <div className="mt-0.5 text-sm text-zinc-300">{PERSON.company}</div>
              </div>
            </div>
          </TiltCard>

          {/* floating live badges */}
          <a
            href={PERSON.codechef}
            target="_blank"
            rel="noreferrer"
            className="animate-float absolute -left-4 top-8 hidden rounded-2xl border border-white/15 bg-black/80 px-3.5 py-2.5 backdrop-blur-xl transition hover:border-amber-400/60 sm:block"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              CodeChef ↗
            </div>
            <div className="font-display text-lg font-bold text-amber-400">
              {ccStars}★ · {ccRating}
            </div>
          </a>
          <a
            href="#coding"
            className="animate-float-slow absolute -right-3 bottom-24 hidden rounded-2xl border border-emerald-400/25 bg-black/80 px-3.5 py-2.5 backdrop-blur-xl transition hover:border-emerald-400/60 sm:block"
          >
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              LIVE SOLVED
            </div>
            <div className="font-display text-lg font-bold text-white">{totalSolved} Qs</div>
          </a>
          <div className="animate-float-slow absolute -right-2 top-4 hidden rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-xl sm:block">
            LangGraph · MCP
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-zinc-500 transition hover:text-orange-300"
        >
          <span className="h-10 w-[1px] bg-gradient-to-b from-orange-400 to-transparent" />
          scroll
        </a>
      </div>
    </section>
  )
}
