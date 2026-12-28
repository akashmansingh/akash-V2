const EDUCATION = [
  {
    period: '2025–29 (exp.)',
    degree: 'Bachelor of Technology, Electronics & Instrumentation',
    place: 'Vellore Institute of Technology, Vellore, Tamil Nadu',
  },
  {
    period: '2016–24',
    degree: 'Higher Secondary Education, CBSE (PCM with Biology)',
    place: 'Delhi Public School, Ruby Park, Kolkata, West Bengal',
  },
]

export default function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-20 md:py-24">
      <div className="wrap">
        <div className="mb-10 flex items-center gap-6">
          <h2 className="section-heading">Education</h2>
          <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
        </div>

        <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {EDUCATION.map((item) => (
            <div
              key={item.degree}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <span className="md:col-span-3 font-mono text-xs text-[var(--color-muted)]">
                {item.period}
              </span>
              <div className="md:col-span-9">
                <div className="font-serif-display text-xl font-medium text-white">
                  {item.degree}
                </div>
                <div className="text-sm text-[var(--color-ink-soft)] mt-1">{item.place}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
