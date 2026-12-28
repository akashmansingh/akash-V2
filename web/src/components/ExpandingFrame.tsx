import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const facts = [
  { label: 'BASED IN', value: 'Vellore, TN' },
  { label: 'DEGREE', value: 'B.Tech EIE · VIT (2025–2029)' },
  { label: 'FOCUS', value: 'Full-Stack · Systems · Embedded' },
  { label: 'OPEN TO', value: 'Internships · Collaborations' },
]

export default function ExpandingFrame() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !frameRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.84, borderRadius: 32 },
        {
          scale: 1,
          borderRadius: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'top 15%',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative z-10 py-10">
      <div
        ref={frameRef}
        className="w-full bg-[var(--color-surface)] border-y border-[var(--color-line)] overflow-hidden will-change-transform"
      >
        <div className="wrap py-24 md:py-32">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-6 mb-14">
            <span className="font-mono-label">01 // EXPANDING FRAME · ABOUT</span>
            <span className="font-mono-label">PROFILE.SPEC</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2
                className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-white"
                style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)' }}
              >
                Engineering at the intersection of software systems and electronics.
              </h2>
              <p className="text-[var(--color-ink-soft)] text-base sm:text-lg max-w-2xl">
                I'm a second-year B.Tech student in Electronics and Instrumentation at VIT Vellore.
                I design and build full-stack tools, low-latency backends, and embedded prototypes—turning
                complex ideas into minimal, reliable products.
              </p>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--color-line)] pt-8 lg:pt-0 lg:pl-10 space-y-6">
              {facts.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b border-[var(--color-line)] pb-4 last:border-b-0"
                >
                  <span className="font-mono-label">{label}</span>
                  <span className="text-sm sm:text-base text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
