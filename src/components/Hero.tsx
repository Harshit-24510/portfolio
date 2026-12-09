import { lazy, Suspense } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  LocateFixed,
  MapPin,
  ScanLine,
} from 'lucide-react'
import { PERSON } from '../data/profile'
import type { LiveStats } from '../lib/useStats'
import { CodingBoard } from './CodingBoard'
import { TiltCard } from './TiltCard'
import './landing.css'

const Terrain = lazy(() =>
  import('./ThreeBackground').then((m) => ({ default: m.ThreeBackground })),
)

export function CodeChefGlyph({ className = 'h-4 w-4' }: { className?: string }) {
  return <img src="/platforms/codechef.svg" alt="" className={className} />
}

export function Hero({ stats, loading }: { stats: LiveStats | null; loading: boolean }) {
  return (
    <section id="top" className="landing">
      <div className="landing-grid" aria-hidden="true" />
      <Suspense fallback={null}>
        <Terrain className="landing-terrain" />
      </Suspense>
      <div className="landing-inner">
        <div className="intro-layout">
          <div className="intro-copy">
            <div className="section-code">
              <span className="cross">✳</span> Developer portfolio <span className="code-rule" />{' '}
              <span className="code-year">2026</span>
            </div>
            <h1>
              Harshit{' '}
              <em>
                Pareta<span>.</span>
              </em>
            </h1>
            <p className="intro-role">
              <span className="prompt-mark">&gt;_</span> AI Engineer <span className="at">@</span>{' '}
              <a href="#experience">NexusBuild AI</a>
            </p>
            <p className="intro-description">
              I build AI agents that use tools, remember context, and get work done. Outside the LLM
              loop, you’ll find me solving problems in competitive programming.
            </p>
            <div className="intro-actions">
              <a href="#projects" className="action-primary">
                <Code2 size={17} /> View projects <ArrowDown size={15} />
              </a>
              <a
                href={PERSON.resumeDrive}
                className="action-secondary"
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={16} /> Résumé <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="intro-social">
              <a href={PERSON.github} target="_blank" rel="noreferrer">
                <Github size={15} />
                GitHub
              </a>
              <a href={PERSON.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} />
                LinkedIn
              </a>
              <span className="intro-location">
                <MapPin size={14} /> India
              </span>
            </div>
          </div>
          <div className="portrait-stage">
            <div className="portrait-offset" aria-hidden="true" />
            <TiltCard className="portrait" intensity={4}>
              <div className="portrait-head">
                <span>
                  <i /> ENGINEER ID
                </span>
                <span>HP—001</span>
              </div>
              <div className="portrait-image">
                <img
                  src={PERSON.photo}
                  alt="Harshit Pareta in front of a hand-painted Dragon Ball mural"
                  fetchPriority="high"
                  width="1084"
                  height="1483"
                />
                <i className="viewfinder vf1" />
                <i className="viewfinder vf2" />
                <i className="viewfinder vf3" />
                <i className="viewfinder vf4" />
                <span className="photo-label">
                  <LocateFixed size={12} /> IIIT UNA, IN
                </span>
              </div>
              <div className="portrait-foot">
                <ScanLine size={16} />
                <span>harshit_pareta.jpg</span>
                <i className="barcode" />
              </div>
            </TiltCard>
          </div>
        </div>
        <CodingBoard stats={stats} loading={loading} />
        <div className="intro-index">
          <span>
            <i /> PORTFOLIO INDEX <span className="slash">/</span> 01—07
          </span>
          <a href="#about">
            Scroll to explore <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
