import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const metaRows = [
  { k: 'based in', v: 'Vellore, Tamil Nadu · Hyderabad, Telangana' },
  { k: 'studying', v: 'B.Tech EIE, VIT Vellore' },
  { k: 'focus', v: 'Backend · AI/ML · Systems Programming' },
  { k: 'codes in', v: 'Python · C++ · Go · Rust' },
  { k: 'status', v: 'Open to Internships and Collaborations' },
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
        { scale: 0.9, borderRadius: 28 },
        {
          scale: 1,
          borderRadius: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'top 20%',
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
        <div className="wrap py-20 md:py-28">
          <div className="mb-12 flex items-center gap-6">
            <h2 className="section-heading">About</h2>
            <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
            <div className="md:col-span-7 space-y-5 text-[var(--color-ink-soft)] text-base leading-relaxed">
              <p>
                Hey all, I am Akash. Though I pursue my degree in the field of Electronics and Instrumentation, my areas of interest are primarily in Backend Engineering and AI/ML.
                I create projects to understand workflows and architectures used in codebases. 
                Beyond academics,being a Core Committee Member of the IEEE-Computer Society Student Chapter
                I have contributed to publicity,marketing and sponsorships.I'm also a part of Juvenile Care as a Junior Core member.
              </p>
              <p>
                Outside development, I practice competitive programming on LeetCode and Codeforces.
                I am actively looking for internships and opportunities.
              </p>
            </div>

            <aside
              aria-label="Quick profile"
              className="md:col-span-5 border-l border-[var(--color-line-strong)] pl-6 font-mono text-xs sm:text-[13px] leading-7 space-y-1.5"
            >
              {metaRows.map(({ k, v }) => (
                <div key={k}>
                  <span className="text-white font-medium">{k}</span>
                  <span className="text-[var(--color-muted)]"> — </span>
                  <span className="text-[var(--color-ink-soft)]">{v}</span>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
