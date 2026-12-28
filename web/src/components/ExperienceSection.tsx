import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ExperienceItem {
  period: string
  org: string
  role: string
  summary: string
  highlight: string
  tags: string[]
}

const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 — PRESENT',
    org: 'VIT VELLORE · INDEPENDENT & RESEARCH',
    role: 'Systems & Full-Stack Builder (Editable Slot)',
    summary:
      'Replace this card with your internship, club, or research role. Describe the core problem you worked on and the technical stack you owned.',
    highlight: 'Key outcome or measurable impact goes here in crisp white.',
    tags: ['TypeScript', 'Node.js', 'Systems', 'Embedded'],
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative z-10 py-20 md:py-24">
      <div className="wrap">
        <div className="mb-12 flex items-center gap-6">
          <h2 className="section-heading">Experience</h2>
          <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
        </div>

        <div className="space-y-6">
          {EXPERIENCES.map((item) => (
            <article
              key={item.role}
              className="exp-card bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-colors duration-200 p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs mb-3">
                <span className="text-white font-medium tracking-[0.06em]">{item.period}</span>
                <span className="text-[var(--color-muted)] tracking-[0.08em]">{item.org}</span>
              </div>

              <h3 className="font-serif-display text-2xl font-medium text-white tracking-[-0.015em]">
                {item.role}
              </h3>

              <p className="mt-4 text-[var(--color-ink-soft)] leading-relaxed max-w-3xl">
                {item.summary}{' '}
                <strong className="text-white font-medium">{item.highlight}</strong>
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
