import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'

function SectionNote({ children }: { children: ReactNode }) {
  const ref = useReveal<HTMLParagraphElement>()
  return <p ref={ref} className="reveal-el section-note">{children}</p>
}

export function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHeader number="04" title="Experience" />
        <SectionNote>
          I'm in my second year at VIT — actively looking for internships and research opportunities. This section will be updated as I gain experience.
        </SectionNote>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <SectionHeader number="05" title="Selected work" />
        <SectionNote>
          Projects in progress — check back soon, or{' '}
          <a href="https://github.com/akashmansingh" target="_blank" rel="noopener noreferrer">browse my GitHub</a>
          {' '}in the meantime.
        </SectionNote>
      </div>
    </section>
  )
}
