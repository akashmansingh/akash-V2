import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'

interface EduEntry {
  deg: string
  inst: string
  period: string
}

interface EduRowProps extends EduEntry {
  stagger: number
}

const entries: EduEntry[] = [
  { deg: 'Bachelor of Technology, Electronics and Instrumentation', inst: 'Vellore Institute of Technology, Vellore, Tamil Nadu', period: 'Jul 2025 – May 2029' },
  { deg: 'High School Diploma', inst: 'Delhi Public School, Ruby Park, Kolkata', period: 'Apr 2016 – May 2024' },
]

function EduRow({ deg, inst, period, stagger }: EduRowProps) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal-el edu-row stagger-${stagger}`}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem', color: 'var(--color-ink)' }}>{deg}</div>
        <div style={{ fontSize: '0.92rem', marginTop: 4, color: 'var(--color-muted)' }}>{inst}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--color-muted)', textAlign: 'right', whiteSpace: 'nowrap' }}>{period}</div>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <SectionHeader number="02" title="Education" />
        {entries.map((e, i) => <EduRow key={e.deg} {...e} stagger={i + 1} />)}
      </div>
    </section>
  )
}
