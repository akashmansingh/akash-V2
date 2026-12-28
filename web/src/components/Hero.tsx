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
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.to(frameRef.current, {
        scale: 0.91,
        y: -24,
        borderRadius: 24,
        opacity: 0.35,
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
      className="relative z-10 min-h-[92vh] flex items-center pt-24 pb-12"
    >
      <div
        ref={frameRef}
        className="w-full will-change-transform py-16 md:py-24"
        style={{ background: 'rgba(0, 0, 0, 0.28)' }}
      >
        <div className="wrap flex flex-col items-center text-center">
          <p className="hero-stagger font-mono-label text-[var(--color-muted)] mb-5">
            VELLORE INSTITUTE OF TECHNOLOGY · ELECTRONICS &amp; INSTRUMENTATION &apos;2025–&apos;2029
          </p>

          <h1
            className="hero-stagger font-serif-display font-medium tracking-[-0.03em] leading-[1.02] text-white"
            style={{ fontSize: 'clamp(3.1rem, 7.2vw, 5.6rem)' }}
          >
            Akash Mansingh
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Well I do like solving problems yet the main thing I believe is breaking down an issue into pieces so as to understand it well before implementing a solution{' '}
            <strong className="text-white font-medium">
              because from an user perspective when we are able to see and reproduce the exact problem then only it can be solved 
            </strong>{' '}
            — while being focused on clean architecture, speed, and reliability.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs sm:text-sm text-[var(--color-ink-soft)]">
            <a
              href="mailto:[YOUR EMAIL]"
              className="hover:text-white transition-colors"
            >
              akashmansingh2006@gmail.com
            </a>
            <span className="text-[var(--color-line-strong)]" aria-hidden="true">/</span>
            <a
              href="https://github.com/akashmansingh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              github.com/akashmansingh
            </a>
            <span className="text-[var(--color-line-strong)]" aria-hidden="true">/</span>
            <a
              href="https://www.linkedin.com/in/akash-mansingh-6092342b4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              linkedin.com/in/akash-mansingh
            </a>
          </div>

          <div className="hero-stagger mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#work')
              }}
              className="btn-editorial solid"
            >
              View Selected Work ↓
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#contact')
              }}
              className="btn-editorial"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
