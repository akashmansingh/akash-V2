import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ProjectItem {
  date: string
  context: string
  title: string
  summary: string
  highlight: string
  tags: string[]
  href: string
}

const PROJECTS: ProjectItem[] = [
  {
    date: '2026',
    context: 'SYSTEMS / RUST',
    title: 'Project Slot 01 — Replace with Flagship Project',
    summary:
      'Summarize the architecture, problem statement, and technical trade-offs of your flagship project here.',
    highlight: 'Highlight the key benchmark, metric, or core capability in bold white.',
    tags: ['Rust', 'Systems', 'CLI'],
    href: 'https://github.com/akashmansingh',
  },
  {
    date: '2026',
    context: 'BACKEND / INFRASTRUCTURE',
    title: 'Project Slot 02 — Replace with Backend or Proxy Project',
    summary:
      'Describe how the service handles routing, concurrency, or data pipelines end to end.',
    highlight: 'Call out latency, throughput, or reliability results clearly.',
    tags: ['Go', 'HTTP/2', 'Networking'],
    href: 'https://github.com/akashmansingh',
  },
  {
    date: '2025',
    context: 'FULL-STACK / AI',
    title: 'Project Slot 03 — Replace with Full-Stack or Retrieval Project',
    summary:
      'Explain the user-facing problem, API design, and database or retrieval strategy.',
    highlight: 'Summarize the measurable improvement or user outcome.',
    tags: ['TypeScript', 'React', 'PostgreSQL'],
    href: 'https://github.com/akashmansingh',
  },
]

export default function MaskedVideo() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const maskRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Scroll-scrubbed clip-path reveal for the motion showcase
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !maskRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        maskRef.current,
        { clipPath: 'inset(12% 8% 12% 8% round 22px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: maskRef.current,
            start: 'top 88%',
            end: 'top 22%',
            scrub: true,
          },
        },
      )

      gsap.from('.work-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-list',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Procedural monochrome signal wave (fallback until you place web/public/reel.mp4)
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
      context.fillStyle = '#060608'
      context.fillRect(0, 0, w, h)

      const lines = 18
      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1)
        const baseY = h * (0.22 + ratio * 0.56)
        context.beginPath()
        for (let x = 0; x <= w; x += 14) {
          const wave =
            Math.sin(x * 0.0075 + t + i * 0.32) * 20 +
            Math.cos(x * 0.0038 - t * 0.65 + i * 0.2) * 12
          const y = baseY + wave
          if (x === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        const alpha = 0.12 + Math.sin(ratio * Math.PI) * 0.28
        context.strokeStyle = `rgba(250, 250, 250, ${alpha.toFixed(3)})`
        context.lineWidth = 1
        context.stroke()
      }
    }

    const loop = () => {
      t += 0.014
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
    <section id="work" ref={sectionRef} className="relative z-10 py-20 md:py-24">
      <div className="wrap">
        <div className="mb-12 flex items-center gap-6">
          <h2 className="section-heading">Selected work</h2>
          <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
        </div>
      </div>

      {/* Masked Video / Demo Stage */}
      <div className="wrap mb-12">
        <div
          ref={maskRef}
          className="relative w-full h-[46vh] min-h-[300px] max-h-[520px] bg-[#060608] border border-[var(--color-line)] overflow-hidden"
        >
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
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          */}
          <div className="relative z-10 h-full p-6 sm:p-9 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono-label text-[var(--color-ink-soft)]">
              <span>FIG.0 — DEMO REEL</span>
              <span>/PUBLIC/REEL.MP4</span>
            </div>
            <p className="font-serif-display italic text-lg sm:text-xl text-[var(--color-ink-soft)] max-w-lg">
              Interactive motion preview — drop your own clip in <code className="font-mono text-xs not-italic text-white">/public/reel.mp4</code> anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Stacked Editorial Project Cards */}
      <div className="wrap work-list space-y-6">
        {PROJECTS.map((p) => (
          <article
            key={p.title}
            className="work-card bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-colors duration-200 p-7 sm:p-9"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs mb-3">
              <span className="text-white font-medium tracking-[0.06em]">{p.date}</span>
              <span className="text-[var(--color-muted)] tracking-[0.08em]">{p.context}</span>
            </div>

            <h3 className="font-serif-display text-2xl font-medium text-white tracking-[-0.015em]">
              {p.title}
            </h3>

            <p className="mt-4 text-[var(--color-ink-soft)] leading-relaxed max-w-3xl">
              {p.summary}{' '}
              <strong className="text-white font-medium">{p.highlight}</strong>
            </p>

            <div className="mt-6 pt-5 border-t border-[var(--color-line)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-white hover:underline underline-offset-4"
              >
                view code ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
