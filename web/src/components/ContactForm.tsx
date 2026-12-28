import { useEffect, useRef, useState, type FormEvent } from 'react'

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string }

interface ContactFormProps {
  onClose: () => void
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const nameRef = useRef<HTMLInputElement | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status.kind === 'sending') return
    setStatus({ kind: 'sending' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        message?: string
        error?: string
      }

      if (!response.ok || !data.ok) {
        setStatus({
          kind: 'error',
          message: data.error || 'Something went wrong. Please try again.',
        })
        return
      }

      setName('')
      setEmail('')
      setMessage('')
      setStatus({
        kind: 'success',
        message: data.message || 'Message sent — I’ll get back to you soon.',
      })
    } catch {
      setStatus({
        kind: 'error',
        message: 'Network error. Please try again or email me directly.',
      })
    }
  }

  const sending = status.kind === 'sending'

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="mt-10 max-w-2xl border border-[var(--color-line)] bg-[var(--color-bg)] p-6 sm:p-8"
    >
      <div className="mb-7 flex items-center justify-between gap-4">
        <span className="font-mono-label">Send a message</span>
        <button
          type="button"
          onClick={onClose}
          className="font-mono text-xs text-[var(--color-muted)] hover:text-white transition-colors"
          aria-label="Close contact form"
        >
          close ✕
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="field-label block mb-2">
            Your name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="field-input"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label block mb-2">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field-input"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="field-label block mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the opportunity, project, or idea..."
          className="field-textarea"
        />
      </div>

      {/* Honeypot — hidden from humans, catches spam bots */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="btn-editorial solid disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending ? 'Sending…' : 'Send Email ↗'}
        </button>

        {status.kind === 'success' && (
          <p role="status" className="font-mono text-xs text-white">
            {status.message}
          </p>
        )}
        {status.kind === 'error' && (
          <p role="alert" className="font-mono text-xs text-[var(--color-ink-soft)]">
            {status.message}{' '}
            <a
              href="mailto:akashmansingh2006@gmail.com"
              className="text-white underline underline-offset-4"
            >
              Email directly
            </a>
          </p>
        )}
      </div>
    </form>
  )
}
