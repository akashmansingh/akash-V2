import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const ref = useReveal()
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHeader number="06" title="Contact" />
        <div ref={ref} className="reveal-el" style={{ maxWidth: 560 }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(1.1rem, 2.2vw, 1.3rem)', color: 'var(--color-ink)', marginBottom: 32 }}>
            Have a project, a role, or just want to say hi? Send me an email — it'll open straight in your mail app.
          </p>
          <a className="btn primary" href="mailto:[YOUR EMAIL]?subject=Portfolio%20contact&body=Hi%20Akash%2C">
            Send me an email
          </a>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginTop: 32 }}>
            {[
              { href: 'mailto:[YOUR EMAIL]', label: '[your.email@example.com]' },
              { href: 'https://www.linkedin.com/in/akash-mansingh-6092342b4', label: 'LinkedIn', ext: true },
              { href: 'https://github.com/akashmansingh', label: 'GitHub', ext: true },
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
        </div>
      </div>
    </section>
  )
}
