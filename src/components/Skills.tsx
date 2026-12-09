import { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILLS, SKILL_MARQUEE } from '../data/profile'
import { Marquee } from './CountUp'
import { Reveal, SectionHeading } from './Reveal'

const CATEGORIES = Object.keys(SKILLS)

export function Skills() {
  const [cat, setCat] = useState(CATEGORIES[0])
  const items = SKILLS[cat].items

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          kicker="skills"
          title="The stack behind the agents."
          sub="Python-first, from research notebooks to containerised APIs. Pick a category — the bars are interactive."
        />

        <Reveal>
          <div className="glass rounded-3xl p-6 sm:p-9">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    cat === c
                      ? 'border-orange-400/60 bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-white'
                      : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {items.map((s, i) => (
                <div key={`${cat}-${s.name}`} className="group">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-zinc-200 transition group-hover:text-white">
                      {s.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{s.level}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      key={`${cat}-${s.name}-bar`}
                      initial={{ width: 0 }}
                      animate={{ width: `${s.level}%` }}
                      transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { k: 'Languages', v: 'Python · C · C++ · R · SQL' },
                { k: 'AI/LLM', v: 'LangGraph · LangChain · MCP · Pydantic' },
                { k: 'Cloud & DevOps', v: 'FastAPI · Docker · AWS · REST' },
              ].map((x) => (
                <div key={x.k} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    {x.k}
                  </div>
                  <div className="mt-1.5 text-sm text-zinc-200">{x.v}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10">
          <Marquee items={SKILL_MARQUEE} />
        </div>
      </div>
    </section>
  )
}
