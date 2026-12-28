import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CircleReveal() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const circleRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !circleRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        circleRef.current,
        { clipPath: 'circle(10% at 50% 50%)' },
        {
          clipPath: 'circle(135% at 50% 50%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 10%',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 min-h-[90vh] flex items-stretch">
      <div
        ref={circleRef}
        className="w-full flex flex-col justify-between bg-[#090909] border-t border-[var(--color-line-strong)]"
      >
        <div className="wrap pt-24 pb-16 flex-1 flex flex-col justify-center">
          <span className="font-mono-label mb-6">06 // CIRCLE REVEAL · CONTACT</span>

          <h2
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-white max-w-4xl"
            style={{ fontSize: 'clamp(2.6rem, 8vw, 6.8rem)' }}
          >
            LET&apos;S BUILD
            <br />
            <span className="outline-type">SOMETHING REAL.</span>
          </h2>

          <p className="mt-8 max-w-lg text-[var(--color-ink-soft)] text-base sm:text-lg">
            Have a role, a system to architect, or a collaboration in mind? Drop an email directly.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              className="btn-mono solid"
              href="mailto:[YOUR EMAIL]?subject=Portfolio%20contact&body=Hi%20Akash%2C"
            >
              Send Email ↗
            </a>
            <a
              className="btn-mono"
              href="https://github.com/akashmansingh"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn-mono"
              href="https://www.linkedin.com/in/akash-mansingh-6092342b4"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <footer className="border-t border-[var(--color-line)] py-7">
          <div className="wrap flex flex-wrap items-center justify-between gap-4 font-mono-label">
            <span>© {new Date().getFullYear()} AKASH MANSINGH</span>
            <span>[your.email@example.com]</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
