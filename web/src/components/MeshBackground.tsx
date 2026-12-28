import { useEffect, useRef } from 'react'

interface MeshNode {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const context = ctx

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let nodes: MeshNode[] = []
    const mouse = { x: -9999, y: -9999 }
    const LINK_DIST = 150
    const MOUSE_DIST = 190
    let raf: number | null = null

    function makeNodes() {
      const count = Math.max(24, Math.min(90, Math.round((W * H) / 22000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() < 0.12 ? 2.2 : 1.2,
      }))
    }

    function resize() {
      if (!canvas) return
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeNodes()
    }

    function step() {
      for (const p of nodes) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -20) p.x = W + 20
        if (p.x > W + 20) p.x = -20
        if (p.y < -20) p.y = H + 20
        if (p.y > H + 20) p.y = -20
      }
    }

    function draw() {
      context.clearRect(0, 0, W, H)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK_DIST) {
            context.strokeStyle = `rgba(95,227,214,${((1 - d / LINK_DIST) * 0.16).toFixed(3)})`
            context.lineWidth = 1
            context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke()
          }
        }
        const mdx = a.x - mouse.x, mdy = a.y - mouse.y
        const md = Math.sqrt(mdx * mdx + mdy * mdy)
        if (md < MOUSE_DIST) {
          context.strokeStyle = `rgba(255,180,84,${((1 - md / MOUSE_DIST) * 0.35).toFixed(3)})`
          context.lineWidth = 1
          context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(mouse.x, mouse.y); context.stroke()
        }
      }
      for (const n of nodes) {
        context.fillStyle = 'rgba(95,227,214,0.55)'
        context.beginPath(); context.arc(n.x, n.y, n.r, 0, Math.PI * 2); context.fill()
      }
    }

    function loop() { step(); draw(); raf = requestAnimationFrame(loop) }

    const onMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onMouseLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    const onVisibility = () => {
      if (document.hidden) {
        if (raf !== null) { cancelAnimationFrame(raf); raf = null }
      } else if (!reduced && raf === null) {
        loop()
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('visibilitychange', onVisibility)

    if (reduced) { draw() } else { loop() }

    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="mesh"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
