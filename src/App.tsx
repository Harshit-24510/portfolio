import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Profiles } from './components/Profiles'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Terminal } from './components/Terminal'
import { useStats } from './lib/useStats'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [palette, setPalette] = useState(false)
  const { data, loading, refreshing, refresh, totalSolved } = useStats()

  const handleDone = useCallback(() => setBooted(true), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#05060a] text-zinc-100">
      {!booted && <Loader onDone={handleDone} />}
      <Cursor />
      <Navbar onOpenPalette={() => setPalette(true)} totalSolved={totalSolved} />
      <main>
        <Hero stats={data} totalSolved={totalSolved} />
        <About stats={data} totalSolved={totalSolved} />
        <Experience />
        <Projects stats={data} />
        <Skills />
        <Profiles
          stats={data}
          loading={loading}
          refreshing={refreshing}
          onRefresh={refresh}
          totalSolved={totalSolved}
        />
        <Terminal stats={data} totalSolved={totalSolved} />
        <Contact stats={data} totalSolved={totalSolved} />
      </main>
      <Footer totalSolved={totalSolved} />
      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        stats={data}
        totalSolved={totalSolved}
      />
    </div>
  )
}
