import { useEffect, useRef } from 'react'

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    if (!isFine) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0
    let hovering = false

    const move = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      const target = e.target as HTMLElement | null
      hovering = !!target?.closest('a, button, [data-cursor="hover"]')
    }

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0) scale(${hovering ? 0.4 : 1})`
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0) scale(${hovering ? 1.7 : 1})`
        ring.current.style.borderColor = hovering
          ? 'rgba(255,122,24,0.9)'
          : 'rgba(255,255,255,0.35)'
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-orange-400 mix-blend-screen lg:block"
      />
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden h-10 w-10 rounded-full border border-white/30 transition-colors duration-200 lg:block"
      />
    </>
  )
}
