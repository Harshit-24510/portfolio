import { motion } from 'framer-motion'
import { Award, Cpu, GraduationCap, Layers, MapPin, Sparkles, Zap } from 'lucide-react'
import { ACHIEVEMENTS, CODING_PROFILES, PERSON, PROJECTS } from '../data/profile'
import { solveSummary, type LiveStats } from '../lib/useStats'
import { Reveal, SectionHeading } from './Reveal'
import { TiltCard } from './TiltCard'

export function About({ stats }: { stats: LiveStats | null }) {
  const solved = solveSummary(stats)
  const figures = [
    {
      label: 'Problems solved',
      value: solved.label,
      hint: solved.count
        ? `${solved.count} of ${CODING_PROFILES.length} platforms reporting${solved.stale || stats?.cached ? ' · Cached' : ''}`
        : 'No platform counts available',
    },
    { label: 'CodeChef rating', value: stats?.codechef?.rating ?? '—', hint: '@kingsman_63' },
    { label: 'Featured projects', value: PROJECTS.length, hint: 'Agent, assistant & recommender' },
    { label: 'Public repos', value: stats?.github?.publicRepos ?? '—', hint: 'GitHub · @Harshit-24510' },
  ]

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          kicker="about"
          title="Engineer who ships agents, not slides."
          sub="I’m Harshit — an AI engineer at NexusBuild AI and a B.Tech CSE (Data Science) student at IIIT Una. I like problems that end with a running demo."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* bio card */}
          <Reveal className="lg:col-span-7">
            <TiltCard className="glass h-full rounded-3xl p-7 sm:p-9" intensity={5}>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                the story
              </div>
              <p className="mt-5 text-lg leading-relaxed text-zinc-200 sm:text-xl">
                I started with Python scripts and competitive programming, fell into machine
                learning, and now spend my days wiring{' '}
                <span className="text-white">LLM agents</span> that actually do work — reasoning
                loops, tool calls, retrieval, validation, deployment.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                My flagship build is a <span className="text-zinc-200">LangGraph + MCP</span>{' '}
                chatbot: a cyclical multi-agent engine with Pydantic-validated tool payloads and a
                streaming UI that exposes every reasoning step. Before that I shipped a voice-driven
                desktop assistant and a sub-200ms movie recommender. Everything on this page is
                live — click through, break it, read the code.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <GraduationCap className="h-3.5 w-3.5 text-orange-400" />
                    education
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    {PERSON.education.degree}
                  </div>
                  <div className="text-xs text-zinc-400">{PERSON.education.institute}</div>
                  <div className="mt-1 font-mono text-xs text-orange-300">
                    {PERSON.education.year}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    based in
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">Kota, Rajasthan</div>
                  <div className="text-xs text-zinc-400">
                    Studying at IIIT Una, Himachal Pradesh
                  </div>
                  <div className="mt-1 font-mono text-xs text-cyan-300">
                    Remote-friendly
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* stats */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {figures.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <TiltCard className="glass h-full rounded-3xl p-6" intensity={8}>
                  <div className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    <span className="text-gradient">{s.value}</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-zinc-200">{s.label}</div>
                  <div className="mt-1 text-xs text-zinc-500">{s.hint}</div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* achievements strip */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-orange-400/40 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-orange-300">
                    {a.badge}
                  </span>
                  <Award className="h-4 w-4 text-zinc-600 transition group-hover:text-orange-400" />
                </div>
                <div className="mt-4 font-display text-lg font-semibold text-white">{a.title}</div>
                <p className="mt-2 text-sm text-zinc-400">{a.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* focus areas */}
        <Reveal className="mt-5">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-400">
                what I work on
              </div>
              <div className="font-mono text-xs text-zinc-500">agents · retrieval · shipping</div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: Cpu,
                  title: 'Agentic systems',
                  body: 'LangGraph state machines with conditional tool routing, memory and MCP servers for external context.',
                },
                {
                  icon: Layers,
                  title: 'ML & retrieval',
                  body: 'Vector spaces, embeddings, cosine ranking, RAG pipelines and evaluation loops with scikit-learn + TensorFlow.',
                },
                {
                  icon: Zap,
                  title: 'Production APIs',
                  body: 'FastAPI services, Pydantic schemas, Docker images and AWS deploys — with streaming UIs on top.',
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-orange-400/30"
                >
                  <Icon className="h-5 w-5 text-orange-400" />
                  <div className="mt-3 font-display text-base font-semibold text-white">
                    {title}
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
