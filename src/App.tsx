import { useEffect, useState } from 'react'
import { About } from './components/About'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Profiles } from './components/Profiles'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Terminal } from './components/Terminal'
import { useStats } from './lib/useStats'

export default function App() {
  const [palette, setPalette] = useState(false)
  const { data, loading, refresh } = useStats()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="relative min-h-screen bg-[#101210] text-zinc-100">
      <Navbar stats={data} onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero stats={data} loading={loading} />
        <About stats={data} />
        <Experience />
        <Projects stats={data} />
        <Skills />
        <Profiles stats={data} loading={loading} onRefresh={refresh} />
        <Terminal stats={data} />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  )
}
