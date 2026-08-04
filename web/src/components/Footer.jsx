export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--color-line)', paddingTop: 26, paddingBottom: 34, position: 'relative', zIndex: 1 }}>
      <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px 24px', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--color-muted)' }}>
        <span>© {new Date().getFullYear()} Akash Mansingh</span>
        <span>built with geometry &amp; caffeine</span>
      </div>
    </footer>
  )
}
