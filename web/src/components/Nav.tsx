import { useEffect, useState, type MouseEvent } from 'react'
import { scrollToTarget } from '../hooks/useSmoothScroll'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'))
    if (!sections.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id)
        })
      },
      { rootMargin: '-40% 0px -52% 0px', threshold: 0 },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#top') {
      scrollToTarget(0)
      history.replaceState(null, '', '#top')
      return
    }
    scrollToTarget(href)
    history.replaceState(null, '', href)
  }

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.86)' : 'rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid var(--color-line)' : '1px solid transparent',
      }}
    >
      <div className="wrap flex items-center justify-between py-4">
        <a
          href="#top"
          onClick={(e) => handleLink(e, '#top')}
          className="font-serif-display italic text-lg font-medium text-white tracking-[-0.01em]"
        >
          Akash Mansingh
        </a>

        <ul className="hidden md:flex items-center gap-7 list-none">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = active === href.slice(1)
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className="font-mono-label pb-1 transition-colors duration-200"
                  style={{
                    color: isActive ? '#FAFAFA' : 'var(--color-muted)',
                    borderBottom: isActive ? '1px solid #FAFAFA' : '1px solid transparent',
                  }}
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="md:hidden font-mono-label border border-[var(--color-line-strong)] px-3 py-1.5 rounded-[2px] text-white"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black border-b border-[var(--color-line)]">
          <ul className="wrap list-none py-4 flex flex-col gap-3">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className="block py-2 font-mono-label text-[var(--color-ink-soft)] hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
