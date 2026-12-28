import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

interface ProjectItem {
  date: string
  context: string
  title: string
  summary: string
  highlight: string
  tags: string[]
  href: string
}

const PROJECTS: ProjectItem[] = [
  {
    date: '2026',
    context: 'SYSTEMS / DISTRIBUTED BACKEND',
    title: 'Distributed Order Processing System',
    summary:
      'Built a high-contention ticket-reservation backend and web app that prevents overselling with PostgreSQL row-level locking; recorded zero oversells in k6 load tests with up to 1,000 virtual users. Implemented an asynchronous saga using a transactional outbox over Redpanda, idempotent consumers, and a dead-letter queue; inventory checks passed after worker and Redis restarts and duplicate-event injection. ',
    highlight:
      'Added a Redis sold-out fast path that cut p95 latency from 37.2 ms to 1.8 ms at ~1,000 req/s in a local Docker A/B benchmark, with OpenTelemetry (Jaeger), Prometheus alerts, and Grafana dashboards.',
    tags: ['Go', 'PostgreSQL', 'Redis', 'Redpanda', 'React', 'Docker', 'OpenTelemetry', 'k6'],
    href: 'https://github.com/akashmansingh',
  },
  {
    date: '2026',
    context: 'SYSTEMS / RUST / NATIVE DESKTOP',
    title: 'Oxidite — Native Terminal Multiplexer',
    summary:
      'Built a cross-platform native terminal app for Windows, macOS, and Linux where shells are owned by a small local Rust server (oxidited) and keep running when you close the window or lose your connection. Implemented portable PTY hosting, VT/ANSI parsing, damage-tracked terminal grids, and a custom wgpu + glyphon GPU renderer with split panes, tabs, a file browser, Markdown preview, and Git review, staging, and commits. Supports local and SSH (with optional tmux) sessions, shell profiles including PowerShell, WSL, Bash, Zsh, and Fish, plus AI coding tool activity detection. ',
    highlight:
      'Private and secure by default: loopback-only 127.0.0.1:3030 listener, token-authenticated clients, TLS required for any non-loopback bind, no telemetry or keystroke logging, and near-zero idle CPU via on-demand redraws.',
    tags: ['Rust', 'Tokio', 'wgpu', 'winit', 'PTY', 'SSH', 'PostgreSQL'],
    href: 'https://github.com/akashmansingh/Oxidite/tree/feat/native-desktop-app',
  },
  {
    date: '2026',
    context: 'AI / RETRIEVAL',
    title: 'Hybrid Retrieval Engine',
    summary:
      'Built a multi-tenant RAG engine combining dense vector search, BM25 with Reciprocal Rank Fusion, cross-encoder reranking, and query rewriting, with cited answers. Enforced JWT-based tenant isolation and document-level access control inside retrieval, tested with canary-string leakage sweeps using adversarial queries. ',
    highlight:
      'Developed an ablation harness reporting Recall@K, MRR, nDCG, and p95 latency with bootstrap confidence intervals.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'OpenSearch', 'RAG', 'Docker'],
    href: 'https://github.com/akashmansingh',
  },
]

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.work-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-list',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="relative z-10 py-20 md:py-24">
      <div className="wrap">
        <div className="mb-12 flex items-center gap-6">
          <h2 className="section-heading">Selected Work</h2>
          <span className="flex-1 h-px bg-[var(--color-line)]" aria-hidden="true" />
        </div>

        <div className="work-list space-y-6">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="work-card bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-[var(--color-line-strong)] transition-colors duration-200 p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs mb-3">
                <span className="text-white font-medium tracking-[0.06em]">{p.date}</span>
                <span className="text-[var(--color-muted)] tracking-[0.08em]">{p.context}</span>
              </div>

              <h3 className="font-serif-display text-2xl font-medium text-white tracking-[-0.015em]">
                {p.title}
              </h3>

              <p className="mt-4 text-[var(--color-ink-soft)] leading-relaxed max-w-3xl">
                {p.summary}
                <strong className="text-white font-medium">{p.highlight}</strong>
              </p>

              <div className="mt-6 pt-5 border-t border-[var(--color-line)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-white hover:underline underline-offset-4"
                >
                  view code ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
