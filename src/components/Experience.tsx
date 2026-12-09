import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Sparkles, Users } from 'lucide-react'
import { EXPERIENCE, LEADERSHIP, PERSON } from '../data/profile'
import { Reveal, SectionHeading } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          kicker="experience"
          title="AI Engineer at NexusBuild AI."
          sub="Shipping agentic AI in production — graphs, tools, protocols and the services around them."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {EXPERIENCE.map((exp) => (
            <Reveal key={exp.company} className="lg:col-span-8">
              <div className="holo-border relative h-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-7 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      currently here
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-lg text-zinc-300">
                      <Briefcase className="h-4 w-4 text-orange-400" />
                      <span className="font-medium text-white">{exp.company}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="font-mono text-sm text-zinc-400">{exp.period}</span>
                    </div>
                  </div>
                  <a
                    href={PERSON.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-300 transition hover:border-orange-400/50 hover:text-white"
                  >
                    verify on LinkedIn ↗
                  </a>
                </div>

                <p className="mt-6 text-base leading-relaxed text-zinc-300">{exp.summary}</p>

                <ul className="mt-6 space-y-3">
                  {exp.bullets.map((b, i) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          {/* side card */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <div className="glass flex h-full flex-col justify-between rounded-3xl p-7">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  how I work
                </div>
                <h4 className="mt-4 font-display text-2xl font-semibold text-white">
                  From notebook to live URL.
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  I prototype in Jupyter, validate with Pydantic, wrap in FastAPI, containerise with
                  Docker and ship a UI people can actually click. Every project below has a public
                  demo and open source code.
                </p>
              </div>
              <div className="mt-6 space-y-2.5">
                {[
                  ['01', 'Prototype & evaluate'],
                  ['02', 'Agent graph + tools'],
                  ['03', 'API + Docker + AWS'],
                  ['04', 'Ship, measure, iterate'],
                ].map(([n, t]) => (
                  <div
                    key={n}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3"
                  >
                    <span className="font-mono text-xs text-orange-400">{n}</span>
                    <span className="text-sm text-zinc-300">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* leadership */}
        <Reveal className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
            <Users className="h-3.5 w-3.5 text-orange-400" />
            positions of responsibility
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {LEADERSHIP.map((l, i) => (
              <motion.div
                key={l.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-orange-400/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-display text-lg font-semibold text-white">{l.role}</div>
                    <div className="text-sm text-orange-300">{l.org}</div>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-400">
                    {l.period}
                  </span>
                </div>
                <p className="mt-3 text-sm text-zinc-400">{l.detail}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
