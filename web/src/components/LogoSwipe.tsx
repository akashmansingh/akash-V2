import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LOGOS = [
  'PYTHON',
  'TYPESCRIPT',
  'RUST',
  'GO',
  'REACT',
  'THREE.JS',
  'NODE.JS',
  'POSTGRESQL',
  'C++',
  'DOCKER',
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
          xPercent: -12,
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

  const items = [...LOGOS, ...LOGOS]

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative z-10 py-14 border-b border-[var(--color-line)] bg-black/80 overflow-hidden"
      aria-label="Technology stack"
    >
      <div className="wrap mb-8 flex items-center justify-between">
        <span className="font-mono-label">02 // LOGO SWIPE · CORE STACK</span>
        <span className="font-mono-label">TOOLS &amp; LANGUAGES</span>
      </div>

      <div ref={shiftRef} className="will-change-transform">
        <div className="swipe-track">
          {items.map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex items-center gap-10 px-8 py-4 border-r border-[var(--color-line)]"
            >
              <span className="w-2 h-2 rounded-full bg-white/40 inline-block" aria-hidden="true" />
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] text-white/85 hover:text-white transition-colors">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
