import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToTarget } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !frameRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.to(frameRef.current, {
        scale: 0.88,
        y: -30,
        borderRadius: 28,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <header
      id="top"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center pt-24 pb-12"
    >
      <div
        ref={frameRef}
        className="w-full min-h-[calc(100vh-6rem)] flex flex-col justify-between border border-transparent will-change-transform"
        style={{ background: 'rgba(0, 0, 0, 0.35)' }}
      >
        <div className="wrap pt-10 flex items-center justify-between gap-4">
          <span className="hero-stagger font-mono-label">
            00 // PORTFOLIO — 2026
          </span>
          <span className="hero-stagger font-mono-label hidden sm:inline">
            VELLORE, IN · B.TECH EIE
          </span>
        </div>

        <div className="wrap my-auto py-16">
          <p className="hero-stagger font-mono-label text-[var(--color-ink-soft)] mb-6">
            SYSTEMS · FULL-STACK · EMBEDDED
          </p>
          <h1
            className="hero-stagger font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-white"
            style={{ fontSize: 'clamp(3.2rem, 11vw, 9.5rem)' }}
          >
            AKASH
            <br />
            <span className="outline-type">MANSINGH</span>
          </h1>
          <p className="hero-stagger mt-8 max-w-xl text-base sm:text-lg text-[var(--color-ink-soft)]">
            Building high-leverage software, APIs, and hardware-adjacent tools.
            Focused on clean architecture, speed, and interfaces that feel alive.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#work')
              }}
              className="btn-mono solid"
            >
              Selected Work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#contact')
              }}
              className="btn-mono"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="wrap pb-8 flex items-center justify-between border-t border-[var(--color-line)] pt-5">
          <span className="font-mono-label">STATUS: AVAILABLE FOR ROLES</span>
          <span className="font-mono-label">[SCROLL TO EXPLORE ↓]</span>
        </div>
      </div>
    </header>
  )
}
