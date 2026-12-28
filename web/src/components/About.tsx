import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'

const facts = [
  { k: 'based in',  v: 'Vellore, TN' },
  { k: 'studying',  v: 'B.Tech EIE, VIT · 2025–2029' },
  { k: 'focus',     v: 'Full-stack · APIs · Embedded' },
  { k: 'codes in',  v: 'Python · C++ · TypeScript · Go · Rust' },
  { k: 'open to',   v: 'internships · collaborations' },
]

export default function About() {
  const prose = useReveal()
  const aside = useReveal()

  return (
    <section id="about">
      <div className="wrap">
        <SectionHeader number="01" title="About" />
        <div className="about-grid">
          <div ref={prose} className="reveal-el" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p style={{ color: 'var(--color-ink-soft)' }}>
              I'm a second-year B.Tech student in Electronics and Instrumentation at VIT Vellore. I'm interested in the overlap between hardware and software — building tools, APIs and web applications that make data useful and systems easier to understand.
            </p>
            <p style={{ color: 'var(--color-ink-soft)' }}>
              Right now I'm focused on strengthening my foundations in full-stack development and embedded systems, and looking for opportunities to apply what I'm learning in real projects.
            </p>
          </div>
          <aside ref={aside} className="reveal-el" aria-label="Quick facts" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
            borderLeft: '2px solid var(--color-line-strong)',
            paddingLeft: 20, lineHeight: 2.2, color: 'var(--color-muted)',
          }}>
            {facts.map(({ k, v }) => (
              <div key={k}>
                <span style={{ color: 'var(--color-stamp)' }}>{k}</span>
                {' — '}
                <span style={{ color: 'var(--color-ink)' }}>{v}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  )
}
