import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    index: '01',
    title: 'PROJECT SLOT 01',
    tag: 'SYSTEMS / RUST',
    summary: 'Replace with your flagship project description and live/repo link.',
    href: 'https://github.com/akashmansingh',
  },
  {
    index: '02',
    title: 'PROJECT SLOT 02',
    tag: 'BACKEND / GO',
    summary: 'Replace with your second project description and architecture highlights.',
    href: 'https://github.com/akashmansingh',
  },
  {
    index: '03',
    title: 'PROJECT SLOT 03',
    tag: 'AI / FULL-STACK',
    summary: 'Replace with your third project description and key metrics.',
    href: 'https://github.com/akashmansingh',
  },
]

export default function MaskedVideo() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const maskRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Scroll-scrubbed clip-path mask reveal
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !maskRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        maskRef.current,
        { clipPath: 'inset(16% 12% 16% 12% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: maskRef.current,
            start: 'top 88%',
            end: 'top 18%',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Minimal procedural monochrome wave backdrop (fallback until you add /reel.mp4)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const context = ctx

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf: number | null = null
    let t = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      context.fillStyle = '#050505'
      context.fillRect(0, 0, w, h)

      const lines = 22
      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1)
        const baseY = h * (0.2 + ratio * 0.6)
        context.beginPath()
        for (let x = 0; x <= w; x += 14) {
          const wave =
            Math.sin(x * 0.008 + t + i * 0.35) * 24 +
            Math.cos(x * 0.004 - t * 0.7 + i * 0.2) * 14
          const y = baseY + wave
          if (x === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        const alpha = 0.08 + Math.sin(ratio * Math.PI) * 0.24
        context.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`
        context.lineWidth = 1
        context.stroke()
      }
    }

    const loop = () => {
      t += 0.015
      draw()
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    if (reduced) draw()
    else loop()

    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="work" ref={sectionRef} className="relative z-10 py-24">
      <div className="wrap mb-10 flex items-center justify-between">
        <span className="font-mono-label">04 // MASKED VIDEO · SELECTED WORK</span>
        <span className="font-mono-label">REEL.01</span>
      </div>

      {/* Masked Video Stage */}
      <div
        ref={maskRef}
        className="relative w-full h-[65vh] min-h-[420px] max-h-[760px] bg-[#050505] overflow-hidden border-y border-[var(--color-line)]"
      >
        {/* Procedural dark canvas fallback; place a file at web/public/reel.mp4 and uncomment <video> below */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/*
        <video
          src="/reel.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        */}

        <div className="relative z-10 h-full wrap flex flex-col justify-between py-10">
          <div className="flex items-center justify-between">
            <span className="font-mono-label text-white/80">SHOWREEL // MOTION FRAME</span>
            <span className="font-mono-label text-white/60">1080P · 60FPS</span>
          </div>
          <div className="max-w-xl">
            <h3
              className="font-display font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              Drop your demo reel in <code className="text-white/75">/public/reel.mp4</code>
            </h3>
            <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
              The clip-path aperture opens smoothly to full bleed as you scroll into view.
            </p>
          </div>
        </div>
      </div>

      {/* Clean Monochrome Work Grid */}
      <div className="wrap mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <a
            key={p.index}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-7 bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-white/50 transition-colors duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono-label">{p.index}</span>
              <span className="font-mono-label text-white/60">{p.tag}</span>
            </div>
            <h4 className="font-display text-xl font-bold text-white group-hover:translate-x-1 transition-transform duration-200">
              {p.title}
            </h4>
            <p className="mt-3 text-sm text-[var(--color-muted)] leading-relaxed">
              {p.summary}
            </p>
            <div className="mt-8 font-mono-label text-white/80 group-hover:text-white">
              VIEW REPO ↗
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
