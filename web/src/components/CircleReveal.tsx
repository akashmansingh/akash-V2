import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import ContactForm from './ContactForm'

export default function CircleReveal() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const circleRef = useRef<HTMLDivElement | null>(null)
  const [formOpen, setFormOpen] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current || !circleRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        circleRef.current,
        { clipPath: 'circle(12% at 50% 50%)' },
        {
          clipPath: 'circle(140% at 50% 50%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 15%',
            scrub: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 min-h-[75vh] flex items-stretch">
      <div
        ref={circleRef}
        className="w-full flex flex-col justify-between bg-[var(--color-surface)] border-t border-[var(--color-line)]"
      >
        <div className="wrap pt-24 pb-20 flex-1 flex flex-col justify-center">
          <div className="mb-10 flex items-center gap-6">
            <h2 className="section-heading">Contact</h2>
            <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
          </div>

          <p
            className="font-serif-display italic font-normal text-white leading-[1.35] max-w-3xl"
            style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.65rem)' }}
          >
            Open to internships, research collaborations and other opportunities.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="btn-editorial solid"
              onClick={() => setFormOpen((open) => !open)}
              aria-expanded={formOpen}
              aria-controls="contact-form"
            >
              Send Email ↗
            </button>
            <a
              className="btn-editorial"
              href="https://github.com/akashmansingh"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="btn-editorial"
              href="https://www.linkedin.com/in/akash-mansingh-6092342b4"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          {formOpen && <ContactForm onClose={() => setFormOpen(false)} />}
        </div>

        <footer className="border-t border-[var(--color-line)] py-7">
          <div className="wrap flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--color-muted)]">
            <span>© {new Date().getFullYear()} Akash Mansingh</span>
            <a
              href="mailto:akashmansingh2006@gmail.com"
              className="hover:text-white transition-colors"
            >
              akashmansingh2006@gmail.com
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
