import { useReveal } from '../hooks/useReveal'

const statusRows: Array<{ k: string; v: string; ok?: boolean }> = [
  { k: 'status',    v: '● online', ok: true },
  { k: 'stack',     v: 'Python · React · Node · PostgreSQL' },
  { k: 'currently', v: 'B.Tech @ VIT · Year 2' },
  { k: 'open to',   v: 'internships · collaborations' },
]

export default function Hero() {
  const r1 = useReveal<HTMLParagraphElement>()
  const r2 = useReveal<HTMLHeadingElement>()
  const r3 = useReveal<HTMLParagraphElement>()
  const r6 = useReveal<HTMLElement>()

  const scrollTo = (id: string) => {
    const t = document.querySelector(id)
    if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  return (
    <header id="top" className="hero-section">
      <div className="wrap" style={{ position: 'relative' }}>
        {/* corner brackets */}
        <span aria-hidden="true" className="left-12 max-sm:left-6" style={{
          position: 'absolute', top: 0,
          width: 22, height: 22, opacity: 0.9, pointerEvents: 'none',
          borderTop: '1px solid var(--color-line-strong)',
          borderLeft: '1px solid var(--color-line-strong)',
        }} />
        <span aria-hidden="true" className="right-12 max-sm:right-6" style={{
          position: 'absolute', top: 0,
          width: 22, height: 22, opacity: 0.9, pointerEvents: 'none',
          borderTop: '1px solid var(--color-line-strong)',
          borderRight: '1px solid var(--color-line-strong)',
        }} />

        <p ref={r1} className="reveal-el" style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.76rem',
          letterSpacing: '0.08em', textTransform: 'uppercase',
          color: 'var(--color-muted)', marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: 'var(--color-stamp)' }}>✛</span>
          Vellore, TN · B.Tech Electronics &amp; Instrumentation, VIT
        </p>

        <h1 ref={r2} className="reveal-el hero-title">Akash Mansingh</h1>

        <p ref={r3} className="reveal-el" style={{
          fontSize: 'clamp(1.02rem, 1.6vw, 1.2rem)',
          color: 'var(--color-muted)', maxWidth: '48em', marginBottom: 28,
        }}>
          <strong style={{ color: 'var(--color-ink)', fontWeight: 600 }}>I build full-stack tools and APIs</strong>
          {' '}at the intersection of software and electronics — from REST APIs and web apps to research tooling.
        </p>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '10px 24px',
          fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginBottom: 36,
        }}>
          {[
            { href: 'mailto:[YOUR EMAIL]', label: '[your.email@example.com]' },
            { href: 'https://www.linkedin.com/in/akash-mansingh-6092342b4', label: 'linkedin.com/in/akash-mansingh', ext: true },
            { href: 'https://github.com/akashmansingh', label: 'github.com/akashmansingh', ext: true },
          ].map(({ href, label, ext }, i, arr) => (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                style={{ color: 'var(--color-ink)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-ink)'}
              >{label}</a>
              {i < arr.length - 1 && <span style={{ color: 'var(--color-line-strong)' }}>/</span>}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 64 }}>
          <a className="btn primary" href="#work"
            onClick={e => { e.preventDefault(); scrollTo('#work') }}>
            View work
          </a>
          <a className="btn" href="#contact"
            onClick={e => { e.preventDefault(); scrollTo('#contact') }}>
            Get in touch
          </a>
        </div>

        <figure ref={r6} className="reveal-el">
          <div className="scan-frame" style={{
            background: 'var(--color-surface-2)',
            border: '1px solid var(--color-line)',
            borderRadius: 4, padding: '22px 28px', maxWidth: 440,
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              letterSpacing: '0.1em', color: 'var(--color-stamp)', marginBottom: 16,
            }}>FIG.0 — SYSTEM STATUS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {statusRows.map(({ k, v, ok }) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: '0.85rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)' }}>{k}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: ok ? 'var(--color-ok)' : 'var(--color-ink)' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </header>
  )
}
