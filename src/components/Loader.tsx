import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINES = [
  '> booting portfolio.exe',
  '> loading langgraph agents ........ ok',
  '> connecting codechef / leetcode / codeforces ... ok',
  '> compiling shaders ................ ok',
  '> welcome, visitor.',
]

export function Loader({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      setShown((s) => Math.min(LINES.length, s + 1))
    }, 260)
    const p = setInterval(() => setProgress((v) => Math.min(100, v + 7)), 60)
    const finish = setTimeout(() => {
      setDone(true)
      setTimeout(onDone, 450)
    }, 1750)
    return () => {
      clearInterval(t)
      clearInterval(p)
      clearTimeout(finish)
    }
  }, [onDone])

  const skip = () => {
    setDone(true)
    onDone()
  }

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          onClick={skip}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#05060a] p-6 sm:p-10"
        >
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
            harshit pareta // ai engineer
          </div>
          <div className="mx-auto w-full max-w-2xl">
            <div className="space-y-2 font-mono text-sm text-zinc-300">
              {LINES.slice(0, shown).map((l) => (
                <div key={l} className="flex items-start gap-2">
                  <span className="text-orange-400">▸</span>
                  <span>{l}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-xs text-zinc-500">
              <span>{progress}%</span>
              <span>click to skip</span>
            </div>
          </div>
          <div className="font-mono text-xs text-zinc-600">© {new Date().getFullYear()}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
