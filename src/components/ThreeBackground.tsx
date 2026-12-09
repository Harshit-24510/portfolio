import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive particle field + wireframe core.
 * The field ripples toward the pointer; the core slowly rotates.
 * Degrades gracefully if WebGL is unavailable.
 */
export function ThreeBackground({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch {
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.set(0, 0.4, 7)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)

    /* ---------- particle field ---------- */
    const COLS = 110
    const ROWS = 70
    const count = COLS * ROWS
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const c1 = new THREE.Color('#ff7a18')
    const c2 = new THREE.Color('#ff2d95')
    const c3 = new THREE.Color('#22d3ee')
    const tmp = new THREE.Color()

    for (let i = 0; i < count; i++) {
      const cx = i % COLS
      const cy = Math.floor(i / COLS)
      positions[i * 3] = (cx - COLS / 2) * 0.16
      positions[i * 3 + 1] = (cy - ROWS / 2) * 0.16
      positions[i * 3 + 2] = 0
      const t = cx / COLS
      if (t < 0.5) tmp.copy(c1).lerp(c2, t * 2)
      else tmp.copy(c2).lerp(c3, (t - 0.5) * 2)
      colors[i * 3] = tmp.r
      colors[i * 3 + 1] = tmp.g
      colors[i * 3 + 2] = tmp.b
    }

    const fieldGeo = new THREE.BufferGeometry()
    fieldGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    fieldGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const fieldMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const field = new THREE.Points(fieldGeo, fieldMat)
    field.rotation.x = -0.95
    field.position.y = -0.6
    scene.add(field)

    /* ---------- wireframe core ---------- */
    const coreGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff7a18,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    core.position.set(3.2, 0.4, -1)
    scene.add(core)

    const innerGeo = new THREE.IcosahedronGeometry(1.15, 0)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const inner = new THREE.Mesh(innerGeo, innerMat)
    inner.position.copy(core.position)
    scene.add(inner)

    /* ---------- pointer ---------- */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const narrow = w < 768
      core.position.x = narrow ? 0 : 3.2
      core.position.y = narrow ? 1.6 : 0.4
      inner.position.copy(core.position)
      core.scale.setScalar(narrow ? 0.7 : 1)
      inner.scale.setScalar(narrow ? 0.7 : 1)
    }
    resize()
    window.addEventListener('resize', resize)

    /* ---------- animation ---------- */
    const clock = new THREE.Clock()
    let raf = 0
    const posAttr = fieldGeo.getAttribute('position') as THREE.BufferAttribute

    const animate = () => {
      const t = clock.getElapsedTime()
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      if (!reduce) {
        const arr = posAttr.array as Float32Array
        for (let i = 0; i < count; i++) {
          const x = arr[i * 3]
          const y = arr[i * 3 + 1]
          const dist = Math.hypot(x - pointer.x * 7, y - pointer.y * 5)
          const ripple = Math.sin(dist * 1.4 - t * 2.2) * 0.28
          const swell = Math.sin(x * 0.55 + t * 0.7) * 0.22 + Math.cos(y * 0.5 + t * 0.5) * 0.22
          arr[i * 3 + 2] = ripple * Math.max(0.15, 1 - dist / 12) + swell
        }
        posAttr.needsUpdate = true

        core.rotation.x = t * 0.12
        core.rotation.y = t * 0.18
        inner.rotation.x = -t * 0.25
        inner.rotation.z = t * 0.2
        camera.position.x = pointer.x * 0.5
        camera.position.y = 0.4 + pointer.y * 0.3
        camera.lookAt(0, 0, 0)
      }

      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('resize', resize)
      fieldGeo.dispose()
      fieldMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} aria-hidden />
}
