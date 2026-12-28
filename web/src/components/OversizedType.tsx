import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EDUCATION = [
  {
    degree: 'B.Tech — Electronics & Instrumentation',
    place: 'Vellore Institute of Technology, Vellore',
    period: '2025 — 2029',
  },
  {
    degree: 'High School Diploma',
    place: 'Delhi Public School, Ruby Park, Kolkata',
    period: '2016 — 2024',
  },
]

export default function OversizedType() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.big-line-inner', {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.big-type-wrap',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.to('.big-line-left', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.big-type-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.big-line-right', {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.big-type-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="craft" ref={sectionRef} className="relative z-10 py-28 md:py-40 overflow-hidden">
      <div className="wrap mb-12 flex items-center justify-between">
        <span className="font-mono-label">03 // OVERSIZED TYPE · FOCUS</span>
        <span className="font-mono-label">DISCIPLINES</span>
      </div>

      <div className="big-type-wrap wrap select-none space-y-1">
        <div className="overflow-hidden">
          <div
            className="big-line-inner big-line-left font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-white"
            style={{ fontSize: 'clamp(3.2rem, 12.5vw, 11.5rem)' }}
          >
            SYSTEMS
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            className="big-line-inner big-line-right font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] outline-type text-right"
            style={{ fontSize: 'clamp(3.2rem, 12.5vw, 11.5rem)' }}
          >
            INTERFACES
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            className="big-line-inner big-line-left font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-white"
            style={{ fontSize: 'clamp(3.2rem, 12.5vw, 11.5rem)' }}
          >
            HARDWARE
          </div>
        </div>
      </div>

      {/* Education & Experience strip */}
      <div className="wrap mt-24 pt-12 border-t border-[var(--color-line)] grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <span className="font-mono-label">EDUCATION &amp; EXPERIENCE</span>
          <p className="mt-4 text-sm text-[var(--color-ink-soft)] max-w-sm">
            Actively seeking software, AI, and systems engineering internships. Replace these lines with your experience entries anytime.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {EDUCATION.map((item) => (
            <div
              key={item.degree}
              className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <div className="font-display text-lg font-semibold text-white">{item.degree}</div>
                <div className="text-sm text-[var(--color-muted)] mt-1">{item.place}</div>
              </div>
              <span className="font-mono-label text-[var(--color-ink-soft)]">{item.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
