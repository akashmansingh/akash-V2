import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SlidingWordmark() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const rowOneRef = useRef<HTMLDivElement | null>(null)
  const rowTwoRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !rowOneRef.current || !rowTwoRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rowOneRef.current,
        { xPercent: 4 },
        {
          xPercent: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        rowTwoRef.current,
        { xPercent: -24 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative z-10 py-20 md:py-28 border-y border-[var(--color-line)] bg-black overflow-hidden select-none"
    >
      <div className="wrap mb-8">
        <span className="font-mono-label">05 // SLIDING WORDMARK</span>
      </div>

      <div className="space-y-3">
        <div
          ref={rowOneRef}
          className="whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-white will-change-transform"
          style={{ fontSize: 'clamp(3.2rem, 10vw, 8.5rem)' }}
        >
          AKASH MANSINGH &nbsp;·&nbsp; AKASH MANSINGH &nbsp;·&nbsp; AKASH MANSINGH
        </div>

        <div
          ref={rowTwoRef}
          className="whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] outline-type will-change-transform"
          style={{ fontSize: 'clamp(3.2rem, 10vw, 8.5rem)' }}
        >
          SYSTEMS &nbsp;·&nbsp; FULL-STACK &nbsp;·&nbsp; EMBEDDED &nbsp;·&nbsp; SYSTEMS &nbsp;·&nbsp; FULL-STACK
        </div>
      </div>
    </section>
  )
}
