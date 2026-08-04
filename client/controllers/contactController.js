const nodemailer = require("nodemailer");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildTransport(){
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== "false",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

async function sendContactMessage(req, res){
  const { name, email, message } = req.body || {};

  if(!name || !email || !message){
    return res.status(400).json({ error: "Name, email and message are all required." });
  }
  if(String(name).length > 120 || String(message).length > 5000){
    return res.status(400).json({ error: "That submission is too long." });
  }
  if(!EMAIL_RE.test(String(email))){
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  // If SMTP isn't configured yet, don't crash — log it so local dev still works.
  if(!process.env.SMTP_USER || !process.env.SMTP_PASS){
    console.log("[contact] SMTP not configured — logging message instead of sending:");
    console.log({ name, email, message });
    return res.status(200).json({ ok: true, note: "Logged locally (SMTP not configured yet)." });
  }

  try{
    const transporter = buildTransport();
    await transporter.sendMail({
      from: `"Portfolio contact form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><b>From:</b> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`
    });
    return res.status(200).json({ ok: true });
  } catch(err){
    console.error("[contact] failed to send email:", err.message);
    return res.status(502).json({ error: "Message could not be sent right now. Please try again shortly." });
  }
}

function escapeHtml(str){
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

module.exports = { sendContactMessage };
