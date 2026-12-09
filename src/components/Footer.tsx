import { ArrowUp, Heart } from 'lucide-react'
import { PERSON } from '../data/profile'

export function Footer({ totalSolved }: { totalSolved: number }) {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <div className="font-display text-lg font-bold text-white">
            {PERSON.name} <span className="text-gradient">.</span>
          </div>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-zinc-500 md:justify-start">
            Built with React, Three.js &amp; a lot of
            <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
            · {totalSolved} live DSA solved · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-zinc-400">
          <a href={PERSON.leetcode} target="_blank" rel="noreferrer" className="hover:text-orange-300">
            leetcode
          </a>
          <a href={PERSON.gfg} target="_blank" rel="noreferrer" className="hover:text-emerald-300">
            gfg
          </a>
          <a href={PERSON.codechef} target="_blank" rel="noreferrer" className="hover:text-amber-300">
            codechef
          </a>
          <a href={PERSON.codeforces} target="_blank" rel="noreferrer" className="hover:text-rose-300">
            codeforces
          </a>
          <a href={PERSON.github} target="_blank" rel="noreferrer" className="hover:text-white">
            github
          </a>
          <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            linkedin
          </a>
          <a href={`mailto:${PERSON.email}`} className="hover:text-white">
            email
          </a>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-300 transition hover:border-orange-400/50 hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5 text-orange-400" />
          back to top
        </a>
      </div>
    </footer>
  )
}
