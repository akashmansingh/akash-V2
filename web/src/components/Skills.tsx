import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'

interface SkillChip {
  n: string
  hot?: boolean
  faint?: boolean
}

interface SkillGroup {
  label: string
  chips: SkillChip[]
}

const groups: SkillGroup[] = [
  { label: 'languages',  chips: [{ n:'Python',hot:true},{n:'C++',hot:true},{n:'JavaScript'},{n:'TypeScript'},{n:'HTML/CSS'}] },
  { label: 'frameworks', chips: [{ n:'React',hot:true},{n:'Node.js'},{n:'Express.js'},{n:'REST API'}] },
  { label: 'libraries',  chips: [{ n:'Pandas'},{n:'NumPy'},{n:'Matplotlib'}] },
  { label: 'tools',      chips: [{ n:'Git'},{n:'GitHub'},{n:'VS Code'},{n:'PyCharm',faint:true}] },
]

function SkillRow({ label, chips, stagger }: SkillGroup & { stagger: number }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal-el skill-row stagger-${stagger}`}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-muted)', paddingTop: 6 }}>
        {label}
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
        {chips.map(({ n, hot, faint }) => (
          <span key={n} className={`chip${hot ? ' hot' : ''}${faint ? ' faint' : ''}`}>{n}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHeader number="03" title="Skills" />
        {groups.map((g, i) => <SkillRow key={g.label} {...g} stagger={i + 1} />)}
      </div>
    </section>
  )
}
