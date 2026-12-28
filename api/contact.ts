import type { IncomingMessage, ServerResponse } from 'node:http'
import nodemailer, { type Transporter } from 'nodemailer'

interface ContactPayload {
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME = 100
const MAX_MESSAGE = 2000
const RATE_LIMIT = 5
const WINDOW_MS = 15 * 60 * 1000

// Best-effort per-instance throttle for warm serverless invocations.
const hits = new Map<string, { count: number; resetAt: number }>()
let transporter: Transporter | null = null

function json(res: ServerResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for']
  const raw = Array.isArray(forwarded) ? forwarded[0] : (forwarded ?? '')
  return raw.split(',')[0].trim() || req.socket.remoteAddress || 'unknown'
}

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = hits.get(ip)
  if (!entry || entry.resetAt <= now) {
    if (hits.size > 1000) {
      for (const [key, value] of hits) {
        if (value.resetAt <= now) hits.delete(key)
      }
    }
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  if (entry.count >= RATE_LIMIT) return true
  entry.count += 1
  return false
}

function getTransport(): Transporter | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 465),
      secure: SMTP_SECURE !== 'false',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      disableFileAccess: true,
      disableUrlAccess: true,
    })
  }
  return transporter
}

function cleanLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim()
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse,
): Promise<void> {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    json(res, 405, { error: 'Method not allowed.' })
    return
  }

  if (rateLimited(getClientIp(req))) {
    json(res, 429, { error: 'Too many messages sent. Please try again later.' })
    return
  }

  let body: ContactPayload
  try {
    body = (
      typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {})
    ) as ContactPayload
  } catch {
    json(res, 400, { error: 'Invalid request body.' })
    return
  }

  // Honeypot: if a bot fills the hidden field, acknowledge without sending mail.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    json(res, 200, { ok: true })
    return
  }

  const name = typeof body.name === 'string' ? cleanLine(body.name) : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > MAX_NAME) {
    json(res, 400, { error: 'Please enter your name (2–100 characters).' })
    return
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    json(res, 400, { error: 'Please enter a valid email address.' })
    return
  }
  if (message.length < 10 || message.length > MAX_MESSAGE) {
    json(res, 400, { error: `Please write a message (10–${MAX_MESSAGE} characters).` })
    return
  }

  const transport = getTransport()
  if (!transport) {
    json(res, 503, {
      error: 'Contact form is not configured yet. Please email me directly.',
    })
    return
  }

  try {
    await transport.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    json(res, 200, { ok: true, message: 'Message sent — I’ll get back to you soon.' })
  } catch (error) {
    console.error('Contact form send failed:', error)
    json(res, 502, {
      error: 'Could not send your message right now. Please try again or email me directly.',
    })
  }
}
