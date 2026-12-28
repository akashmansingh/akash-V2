import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

interface SectionHeaderProps {
  number: string
  title: string
}

export default function SectionHeader({ number, title }: SectionHeaderProps) {
  const titleRef = useReveal<HTMLHeadingElement>()
  const wrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('section-in'); obs.unobserve(el) } },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={wrapRef} style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 48 }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-stamp)', whiteSpace: 'nowrap' }}>
        {number}
      </span>
      <h2 ref={titleRef} className="reveal-el" style={{
        fontFamily: 'var(--font-display)', fontWeight: 600,
        fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.01em',
        color: 'var(--color-ink)', position: 'relative',
      }}>
        {title}
        <svg style={{ position: 'absolute', left: 0, bottom: -8, width: '100%', height: 10, overflow: 'visible' }}
          viewBox="0 0 230 12" preserveAspectRatio="none" aria-hidden="true">
          <path className="scribble-path" d="M3 8 L 60 8 L 60 3 L 130 3 L 130 9 L 227 9"
            fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </h2>
      <span style={{ flex: 1, height: 1, backgroundColor: 'var(--color-line)', transform: 'translateY(-4px)' }} aria-hidden="true" />
    </div>
  )
}
