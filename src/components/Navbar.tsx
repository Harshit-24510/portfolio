import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Command, Menu, X, FileText, ArrowUpRight } from 'lucide-react'
import { PERSON } from '../data/profile'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Coding', href: '#coding' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({
  onOpenPalette,
  totalSolved,
}: {
  onOpenPalette: () => void
  totalSolved: number
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean,
    ) as Element[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive('#' + e.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400"
      />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5"
            aria-label="Harshit Pareta — home"
          >
            <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 font-display text-sm font-bold text-white transition group-hover:border-orange-400/60">
              <span className="text-gradient">HP</span>
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 sm:block">
              harshit<span className="text-orange-400">.dev</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 backdrop-blur-xl lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                  active === l.href
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#coding"
              title="Live total questions solved across LeetCode, GeeksforGeeks, CodeChef & Codeforces"
              className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-200 transition hover:border-emerald-400/60 hover:text-white xl:flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-semibold text-white">{totalSolved}</span>
              <span className="text-emerald-300/90">Solved</span>
            </a>

            <button
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-zinc-300 transition hover:border-orange-400/50 hover:text-white sm:flex"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5 text-orange-400" />
              <span>K</span>
            </button>
            <a
              href={PERSON.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white md:flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_30px_-6px_rgba(255,122,24,0.8)] transition hover:brightness-110"
            >
              Hire me
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="mx-auto mt-3 max-w-7xl px-4 lg:hidden"
            >
              <div className="glass-strong rounded-2xl p-3">
                <a
                  href="#coding"
                  onClick={() => setOpen(false)}
                  className="mb-1 flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-200"
                >
                  <span>Live Questions Solved</span>
                  <span className="font-bold text-white">{totalSolved}</span>
                </a>
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={PERSON.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block rounded-xl px-3 py-2.5 text-sm text-orange-300"
                >
                  Resume (PDF)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
