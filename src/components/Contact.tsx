import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { PERSON } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import {
  CodeChefGlyph,
  CodeforcesGlyph,
  GFGGlyph,
  LeetCodeGlyph,
} from './PlatformIcons'
import { Reveal, SectionHeading } from './Reveal'

export function Contact({ stats, totalSolved }: { stats: LiveStats; totalSolved: number }) {
  const [copied, setCopied] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PERSON.email}`
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email ? `reply to: ${form.email}` : ''}`,
    )
    window.location.href = `mailto:${PERSON.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const lcSolved = stats.leetcode?.totalSolved ?? 601
  const gfgSolved = stats.gfg?.totalSolved ?? 35
  const ccSolved = stats.codechef?.totalSolved ?? 64
  const ccStars = stats.codechef?.stars ?? 3
  const ccRating = stats.codechef?.rating ?? 1649
  const cfSolved = stats.codeforces?.totalSolved ?? 39

  const profileTiles = [
    {
      k: 'leetcode',
      v: `${PERSON.handles.leetcode} · ${lcSolved} solved`,
      href: PERSON.leetcode,
      icon: <LeetCodeGlyph className="h-4 w-4 text-orange-400" />,
    },
    {
      k: 'geeksforgeeks',
      v: `${PERSON.handles.gfg} · ${gfgSolved} solved`,
      href: PERSON.gfg,
      icon: <GFGGlyph className="h-4 w-4 text-emerald-400" />,
    },
    {
      k: 'codechef',
      v: `${PERSON.handles.codechef} · ${ccStars}★ (${ccRating}) · ${ccSolved} solved`,
      href: PERSON.codechef,
      icon: <CodeChefGlyph className="h-4 w-4 text-amber-400" />,
    },
    {
      k: 'codeforces',
      v: `${PERSON.handles.codeforces} · ${cfSolved} solved`,
      href: PERSON.codeforces,
      icon: <CodeforcesGlyph className="h-4 w-4 text-rose-400" />,
    },
    {
      k: 'github',
      v: `${PERSON.handles.github} · ${stats.github?.publicRepos ?? 12} repos`,
      href: PERSON.github,
      icon: <Github className="h-4 w-4 text-violet-400" />,
    },
    {
      k: 'linkedin',
      v: PERSON.handles.linkedin,
      href: PERSON.linkedin,
      icon: <Linkedin className="h-4 w-4 text-sky-400" />,
    },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-4xl rounded-full bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-cyan-500/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          kicker="contact"
          title="Let’s build something."
          sub="Hiring for AI/ML, internships, collaborations or just want to say hi — the inbox and all my coding profiles are right below."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="holo-border glass h-full rounded-3xl p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
                  direct line
                </div>
                <a
                  href="#coding"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {totalSolved} live questions solved
                </a>
              </div>

              <div className="mt-4 break-all font-display text-2xl font-bold text-white sm:text-4xl">
                <span className="text-gradient">{PERSON.email}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PERSON.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-orange-400/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-orange-400" />
                      Copy email
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowResume(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-orange-400/60"
                >
                  <FileText className="h-4 w-4 text-cyan-400" />
                  View resume
                </button>
                <a
                  href={`tel:${PERSON.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-orange-400/60"
                >
                  <Phone className="h-4 w-4 text-orange-400" />
                  {PERSON.phone}
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {profileTiles.map((t) => (
                  <a
                    key={t.k}
                    href={t.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 transition hover:border-orange-400/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0">{t.icon}</span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                          {t.k}
                        </div>
                        <div className="truncate text-sm text-zinc-200">{t.v}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-orange-400" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <form onSubmit={submit} className="glass h-full rounded-3xl p-7 sm:p-9">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
                quick message
              </div>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    your name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-400/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    your email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ada@analytical.engine"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-400/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="We need an AI engineer who can ship agents…"
                    className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3.5 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  {sent ? 'Opening your mail app…' : 'Send message'}
                </button>
                <p className="text-center font-mono text-[11px] text-zinc-500">
                  Opens your mail client addressed to {PERSON.email}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {showResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResume(false)}
            className="fixed inset-0 z-[110] grid place-items-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c12]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="font-display text-sm font-semibold text-white">
                  Harshit Pareta — Resume
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PERSON.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-3.5 py-1.5 text-xs font-semibold text-black"
                  >
                    Download PDF
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => setShowResume(false)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-zinc-300"
                    aria-label="Close resume"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-black">
                <iframe
                  src={PERSON.resumeEmbed}
                  title="Harshit Pareta resume"
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
