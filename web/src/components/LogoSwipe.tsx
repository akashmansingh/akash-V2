import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MARQUEE_ITEMS = [
  'PYTHON',
  'C++',
  'GO',
  'RUST',
  'TYPESCRIPT',
  'JAVASCRIPT',
  'SQL',
  'FASTAPI',
  'REACT',
  'TOKIO',
  'AXUM',
  'POSTGRESQL',
  'REDIS',
  'REDPANDA',
  'QDRANT',
  'OPENSEARCH',
  'DOCKER',
  'OPENTELEMETRY',
]

interface SkillChip {
  label: string
  variant?: 'primary' | 'default' | 'familiar'
}

interface SkillRow {
  category: string
  items: SkillChip[]
}

const SKILL_ROWS: SkillRow[] = [
  {
    category: 'PROGRAMMING',
    items: [
      { label: 'Python', variant: 'primary' },
      { label: 'C++' },
      { label: 'Go' },
      { label: 'Rust' },
      { label: 'TypeScript' },
      { label: 'JavaScript' },
      { label: 'SQL' },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { label: 'RAG', variant: 'primary' },
      { label: 'OpenCV' },
      { label: 'Ultralytics' },
      { label: 'Scikit-Learn' },
      { label: 'Pandas' },
      { label: 'NumPy' },
      { label: 'Matplotlib' },
      { label: 'Seaborn' },
      { label: 'Pydantic' },
    ],
  },
  {
    category: 'BACKEND',
    items: [
      { label: 'FastAPI' },
      { label: 'Node.js' },
      { label: 'Express.js' },
      { label: 'React' },
      { label: 'REST APIs' },
      { label: 'WebSockets' },
      { label: 'Tokio' },
      { label: 'Axum' },
      { label: 'Streamlit' },
    ],
  },
  {
    category: 'DATA & MESSAGING',
    items: [
      { label: 'PostgreSQL' },
      { label: 'Redis' },
      { label: 'Redpanda (Kafka API)' },
      { label: 'MongoDB' },
      { label: 'SQLite' },
      { label: 'Qdrant' },
      { label: 'OpenSearch' },
    ],
  },
  {
    category: 'TOOLS',
    items: [
      { label: 'Docker' },
      { label: 'Git' },
      { label: 'GitHub' },
      { label: 'Prometheus' },
      { label: 'Grafana' },
      { label: 'OpenTelemetry' },
      { label: 'k6' },
      { label: 'LM Studio' },
      { label: 'n8n' },
      { label: 'MATLAB' },
      { label: 'Vivado' },
    ],
  },
]

export default function LogoSwipe() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const shiftRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !shiftRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        shiftRef.current,
        { xPercent: 0 },
        {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section id="skills" ref={sectionRef} className="relative z-10 py-20 md:py-24">
      <div className="wrap">
        <div className="mb-10 flex items-center gap-6">
          <h2 className="section-heading">Skills</h2>
          <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
        </div>

        {/* Structured Skills Table */}
        <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {SKILL_ROWS.map((row) => (
            <div
              key={row.category}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
            >
              <span className="sm:col-span-3 font-mono-label">{row.category}</span>
              <div className="sm:col-span-9 flex flex-wrap gap-2.5">
                {row.items.map(({ label, variant }) => (
                  <span
                    key={label}
                    className={`tag-pill${variant === 'primary' ? ' primary' : ''}${variant === 'familiar' ? ' familiar' : ''}`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Logo Swipe Band */}
      <div
        className="mt-14 py-5 border-y border-[var(--color-line)] bg-[var(--color-surface)] overflow-hidden"
        aria-hidden="true"
      >
        <div ref={shiftRef} className="will-change-transform">
          <div className="swipe-track">
            {marquee.map((name, idx) => (
              <div
                key={`${name}-${idx}`}
                className="flex items-center gap-8 px-7 border-r border-[var(--color-line)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-muted)] inline-block" />
                <span className="font-mono text-sm tracking-[0.14em] text-[var(--color-ink-soft)]">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
