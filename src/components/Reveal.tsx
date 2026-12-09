import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  index,
  kicker,
  title,
  sub,
}: {
  index: string
  kicker: string
  title: string
  sub?: string
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-orange-400/90">
        <span>{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-orange-400 to-pink-500" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">{sub}</p>}
    </Reveal>
  )
}
