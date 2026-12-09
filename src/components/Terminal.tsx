import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon } from 'lucide-react'
import { PERSON, PROJECTS, SKILLS } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import { Reveal, SectionHeading } from './Reveal'

type Line = { id: number; kind: 'cmd' | 'out' | 'link' | 'accent'; text: string }

const HELP = [
  'whoami            — who is Harshit?',
  'stats             — live questions solved across all platforms',
  'profiles          — coding profile links (leetcode, gfg, codechef, codeforces)',
  'experience        — current role @ NexusBuild AI',
  'projects          — live AI projects & demos',
  'skills            — tech stack',
  'contact           — email & phone',
  'open <site>       — leetcode | gfg | codechef | codeforces | github | linkedin | resume',
  'resume            — open the CV',
  'hire              — work with me',
  'sudo hire         — fast-track the hiring',
  'clear             — clear the screen',
]

export function Terminal({ stats, totalSolved }: { stats: LiveStats; totalSolved: number }) {
  const [lines, setLines] = useState<Line[]>([
    { id: 1, kind: 'accent', text: 'harshit@portfolio:~$ welcome' },
    {
      id: 2,
      kind: 'out',
      text: "Interactive shell. Type 'help' or 'stats' — or tap a command below.",
    },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIndex, setHIndex] = useState(-1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const idRef = useRef(10)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const push = (kind: Line['kind'], text: string) => {
    idRef.current += 1
    setLines((prev) => [...prev, { id: idRef.current, kind, text }])
  }

  const run = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    setHistory((h) => [cmd, ...h])
    setHIndex(-1)
    push('cmd', cmd)
    const [name, ...rest] = cmd.toLowerCase().split(/\s+/)
    const arg = rest[0]

    const lc = stats.leetcode?.totalSolved ?? 601
    const cc = stats.codechef?.totalSolved ?? 64
    const cf = stats.codeforces?.totalSolved ?? 39
    const gfg = stats.gfg?.totalSolved ?? 35
    const ccStars = stats.codechef?.stars ?? 3
    const ccRating = stats.codechef?.rating ?? 1649

    switch (name) {
      case 'help':
        HELP.forEach((l) => push('out', l))
        break
      case 'whoami':
        push('accent', `${PERSON.name} — ${PERSON.role} @ ${PERSON.company}`)
        push('out', 'B.Tech CSE (Data Science), IIIT Una (2024 — present).')
        push('out', 'Builds LangGraph agents, MCP tool servers, RAG pipelines, FastAPI services.')
        push(
          'out',
          `${ccStars}★ CodeChef (${ccRating}) · ${totalSolved} DSA problems solved live (LC ${lc}, CC ${cc}, CF ${cf}, GFG ${gfg}).`,
        )
        break
      case 'stats':
        push('accent', `LIVE TOTAL QUESTIONS SOLVED: ${totalSolved}`)
        push('out', `  LeetCode      : ${lc} solved (contest rating ${stats.leetcode?.contestRating ?? 1719})`)
        push('out', `  CodeChef      : ${cc} solved (${ccStars}★ · rating ${ccRating})`)
        push('out', `  Codeforces    : ${cf} solved (rating ${stats.codeforces?.rating ?? 678})`)
        push('out', `  GeeksforGeeks : ${gfg} solved (score ${stats.gfg?.codingScore ?? 102})`)
        break
      case 'experience':
        push('accent', `${PERSON.role} — ${PERSON.company} (present)`)
        push('out', '· LangGraph + LangChain agent graphs with tool routing & memory')
        push('out', '· MCP servers for standardized external tool access')
        push('out', '· FastAPI + Pydantic services, Dockerised, deployed on AWS')
        break
      case 'projects':
        PROJECTS.forEach((p) => {
          push('accent', `${p.emoji} ${p.title}`)
          push('link', `   demo   → ${p.demo}`)
          push('link', `   code   → ${p.github}`)
        })
        break
      case 'skills':
        Object.entries(SKILLS).forEach(([cat, v]) => {
          push('accent', cat)
          push('out', '  ' + v.items.map((i) => i.name).join(' · '))
        })
        break
      case 'profiles':
        push('accent', `competitive programming (${totalSolved} live solved) & socials`)
        push('link', `  leetcode   (${lc}) → ${PERSON.leetcode}`)
        push('link', `  gfg        (${gfg}) → ${PERSON.gfg}`)
        push('link', `  codechef   (${cc}) → ${PERSON.codechef}`)
        push('link', `  codeforces (${cf}) → ${PERSON.codeforces}`)
        push('link', `  github          → ${PERSON.github}`)
        push('link', `  linkedin        → ${PERSON.linkedin}`)
        break
      case 'contact':
        push('accent', PERSON.email)
        push('out', `phone: ${PERSON.phone}`)
        push('out', 'Or use the contact form below — it opens straight in your mail app.')
        break
      case 'resume':
        push('out', 'opening resume…')
        window.open(PERSON.resume, '_blank', 'noopener')
        break
      case 'open': {
        const map: Record<string, string> = {
          github: PERSON.github,
          linkedin: PERSON.linkedin,
          codechef: PERSON.codechef,
          leetcode: PERSON.leetcode,
          codeforces: PERSON.codeforces,
          gfg: PERSON.gfg,
          geeksforgeeks: PERSON.gfg,
          resume: PERSON.resume,
        }
        const url = map[arg || '']
        if (url) {
          push('out', `opening ${url}`)
          window.open(url, '_blank', 'noopener')
        } else {
          push('out', 'usage: open <leetcode|gfg|codechef|codeforces|github|linkedin|resume>')
        }
        break
      }
      case 'hire':
        push('accent', `let's talk → ${PERSON.email}`)
        window.location.href = `mailto:${PERSON.email}?subject=${encodeURIComponent(
          'Opportunity for Harshit',
        )}`
        break
      case 'sudo':
        if (arg === 'hire') {
          push('accent', '✔ access granted — candidate is ready')
          push('out', 'compiling offer… ████████████ 100%')
          push('accent', `send the offer to ${PERSON.email} and consider it shipped 🚀`)
        } else {
          push('out', 'nice try. only `sudo hire` works here.')
        }
        break
      case 'date':
        push('out', new Date().toString())
        break
      case 'clear':
        setLines([])
        break
      default:
        push('out', `command not found: ${name}. try 'help'.`)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(history.length - 1, hIndex + 1)
      if (history[next]) {
        setHIndex(next)
        setInput(history[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = hIndex - 1
      if (next < 0) {
        setHIndex(-1)
        setInput('')
      } else {
        setHIndex(next)
        setInput(history[next])
      }
    }
  }

  const quick = ['help', 'stats', 'profiles', 'whoami', 'projects', 'skills', 'contact', 'sudo hire']

  return (
    <section id="terminal" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          kicker="interactive"
          title="Talk to the portfolio."
          sub="A real shell. Type 'stats' or 'profiles' to inspect live solved counts, or tap a suggestion."
        />

        <Reveal>
          <div
            onClick={() => inputRef.current?.focus()}
            className="overflow-hidden rounded-3xl border border-white/15 bg-[#07090f] shadow-[0_40px_120px_-30px_rgba(255,45,149,0.35)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                <TerminalIcon className="h-3.5 w-3.5 text-orange-400" />
                harshit@portfolio: ~
              </div>
              <div className="font-mono text-[11px] text-zinc-600">bash</div>
            </div>

            <div
              ref={scrollRef}
              className="h-[380px] space-y-1.5 overflow-y-auto p-5 font-mono text-[13px] leading-relaxed"
            >
              {lines.map((l) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18 }}
                  className={
                    l.kind === 'cmd'
                      ? 'text-white'
                      : l.kind === 'accent'
                        ? 'text-orange-300'
                        : l.kind === 'link'
                          ? 'break-all text-cyan-300'
                          : 'whitespace-pre-wrap text-zinc-400'
                  }
                >
                  {l.kind === 'cmd' && <span className="text-emerald-400">➜ ~ </span>}
                  {l.text}
                </motion.div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  run(input)
                  setInput('')
                }}
                className="flex items-center gap-2 pt-1"
              >
                <span className="text-emerald-400">➜ ~</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="type 'help' or 'stats'"
                  className="w-full bg-transparent text-white outline-none placeholder:text-zinc-600"
                  spellCheck={false}
                  aria-label="Terminal command"
                />
              </form>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3">
              {quick.map((q) => (
                <button
                  key={q}
                  onClick={() => run(q)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300 transition hover:border-orange-400/50 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
