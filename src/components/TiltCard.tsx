import { useRef, useState, type ReactNode } from 'react'

export function TiltCard({
  children,
  className = '',
  intensity = 12,
}: {
  children: ReactNode
  className?: string
  intensity?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<{ transform: string; glare: string }>({
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
    glare: 'radial-gradient(600px circle at 50% 50%, rgba(255,255,255,0), rgba(255,255,255,0))',
  })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * intensity
    const ry = (px - 0.5) * intensity
    setStyle({
      transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01,1.01,1.01)`,
      glare: `radial-gradient(500px circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.10), rgba(255,255,255,0) 60%)`,
    })
  }

  const onLeave = () =>
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      glare: 'radial-gradient(600px circle at 50% 50%, rgba(255,255,255,0), rgba(255,255,255,0))',
    })

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform: style.transform, transition: 'transform 220ms cubic-bezier(0.16,1,0.3,1)' }}
      className={`relative will-change-transform ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-90"
        style={{ background: style.glare }}
      />
      {children}
    </div>
  )
}
