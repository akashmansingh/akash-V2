import type { Request, Response } from "express";
import nodemailer, { type Transporter } from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

let cachedTransporter: Transporter | null = null;

function getTransport(): Transporter {
  if (cachedTransporter) return cachedTransporter;

  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== "false",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return cachedTransporter;
}

export async function sendContactMessage(req: Request, res: Response): Promise<void> {
  const body = (req.body ?? {}) as ContactBody;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email and message are all required." });
    return;
  }
  if (name.length > 120 || email.length > 254 || message.length > 5000) {
    res.status(400).json({ error: "That submission is too long." });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }

  // If SMTP isn't configured yet, don't crash — log it so local dev still works.
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("[contact] SMTP not configured — logging message instead of sending:");
    console.log({ name, email, message });
    res.status(200).json({ ok: true, note: "Logged locally (SMTP not configured yet)." });
    return;
  }

  const safeName = name.replace(/[\r\n]+/g, " ");

  try {
    const transporter = getTransport();
    await transporter.sendMail({
      from: `"Portfolio contact form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `New portfolio message from ${safeName}`,
      text: `From: ${safeName} <${email}>\n\n${message}`,
      html: `<p><b>From:</b> ${escapeHtml(safeName)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
    });
    res.status(200).json({ ok: true });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : "Unknown error";
    console.error("[contact] failed to send email:", errMsg);
    res.status(502).json({ error: "Message could not be sent right now. Please try again shortly." });
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
