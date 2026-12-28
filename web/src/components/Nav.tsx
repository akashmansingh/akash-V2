import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'))
    if (!sections.length) return
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id) }) },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const scrollTo = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      history.replaceState(null, '', '#top')
      return
    }
    const target = document.querySelector(href)
    if (!target) return
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
    history.replaceState(null, '', href)
  }

  const navStyle: CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    background: 'rgba(10,12,18,0.75)',
    backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
    borderBottom: scrolled ? '1px solid var(--color-line)' : '1px solid transparent',
    boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.3)' : 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s',
  }

  return (
    <nav style={navStyle} aria-label="Main">
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', paddingTop: 16, paddingBottom: 16 }}>
        <a href="#top" onClick={e => scrollTo(e, '#top')} style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.95rem',
          letterSpacing: '0.02em', color: 'var(--color-ink)', textDecoration: 'none',
          transition: 'color 0.2s', flexShrink: 0,
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--color-ink)'}
        >
          <span style={{ color: 'var(--color-stamp)' }}>[</span>
          Akash&nbsp;Mansingh
          <span style={{ color: 'var(--color-stamp)' }}>]</span>
        </a>

        {/* desktop links */}
        <ul style={{ display: 'flex', gap: 28, listStyle: 'none', marginLeft: 'auto' }} className="desktop-nav">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = active === href.slice(1)
            return (
              <li key={href}>
                <a href={href} onClick={e => scrollTo(e, href)} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.74rem',
                  letterSpacing: '0.05em', textTransform: 'uppercase',
                  color: isActive ? 'var(--color-accent)' : 'var(--color-muted)',
                  borderBottom: `2px solid ${isActive ? 'var(--color-stamp)' : 'transparent'}`,
                  paddingBottom: 2, textDecoration: 'none',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--color-ink)' }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--color-muted)' }}
                >{label}</a>
              </li>
            )
          })}
        </ul>

        {/* hamburger */}
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}
          style={{
            display: 'none', marginLeft: 'auto', background: 'none',
            border: '1px solid var(--color-line)', borderRadius: 3,
            padding: '8px 9px', cursor: 'pointer', flexDirection: 'column', gap: 4,
          }}
          className="hamburger"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 18, height: 2,
              background: 'var(--color-ink)',
              transform: menuOpen
                ? i === 0 ? 'translateY(6px) rotate(45deg)'
                : i === 2 ? 'translateY(-6px) rotate(-45deg)' : 'none'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
              transition: 'transform 0.25s, opacity 0.2s',
            }} />
          ))}
        </button>
      </div>

      {/* mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--color-bg-alt)',
          borderBottom: '1px solid var(--color-line)',
        }}>
          <ul style={{ listStyle: 'none', padding: '8px 24px 16px' }}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={e => scrollTo(e, href)} style={{
                  display: 'block', padding: '12px 0',
                  fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                  color: active === href.slice(1) ? 'var(--color-accent)' : 'var(--color-muted)',
                  textDecoration: 'none',
                }}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
