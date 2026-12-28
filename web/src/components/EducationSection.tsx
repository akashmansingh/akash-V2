const EDUCATION = [
  {
    period: '2025–29 (exp.)',
    degree: 'Bachelor of Technology, Electronics & Instrumentation',
    place: 'Vellore Institute of Technology, Vellore, Tamil Nadu',
  },
  {
    period: '2016–24',
    degree: 'High School Diploma (CBSE)',
    place: 'Delhi Public School, Ruby Park, Kolkata',
  },
]

const BEYOND = [
  {
    code: '[SYS]',
    title: 'Systems & hardware',
    body: 'Enthusiast in low-level systems, APIs, and embedded electronics — I like knowing how things actually run underneath.',
  },
  {
    code: '</>',
    title: 'Problem solving',
    body: 'Practicing algorithms, clean systems design, and fast debugging across Python, C++, TypeScript, and Go.',
  },
  {
    code: '[3D]',
    title: 'Interactive web',
    body: 'Exploring WebGL, Three.js, and scroll-driven interfaces that feel responsive without sacrificing readability.',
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

        {/* Beyond the syllabus */}
        <div className="mt-20">
          <div className="mb-10 flex items-center gap-6">
            <h2 className="section-heading">Beyond the syllabus</h2>
            <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BEYOND.map((card) => (
              <div
                key={card.title}
                className="bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-colors duration-200 p-6"
              >
                <span className="font-mono text-xs text-white">{card.code}</span>
                <h3 className="mt-3 font-serif-display text-xl font-medium text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-[var(--color-ink-soft)] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
