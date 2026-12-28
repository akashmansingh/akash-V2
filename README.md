# Portfolio Website — Akash Mansingh

A pitch-black editorial personal portfolio built with **React 19 + TypeScript + Vite 8 + Tailwind CSS v4**, with Lenis smooth scrolling, GSAP ScrollTrigger framing, and a Three.js background. Contact form emails are sent by a **Vercel Serverless Function** (`api/contact.ts`) using Nodemailer + SMTP. A standalone Express copy of the API also lives in `client/` for local development.

```
akash-V2/
├── vercel.json                # Vercel production build + cache/security headers
├── api/contact.ts             # POST /api/contact — validates + sends mail via SMTP
├── .env.example               # SMTP env vars for Vercel
├── package.json               # root deps for the serverless function (nodemailer)
├── web/                       # Production frontend
│   ├── index.html
│   ├── vite.config.ts         # dev proxy: /api -> localhost:5000
│   ├── tsconfig*.json
│   ├── package.json
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── lib/gsap.ts        # single GSAP + ScrollTrigger registration
│       ├── hooks/
│       │   └── useSmoothScroll.ts
│       └── components/
│           ├── ProgressBar.tsx
│           ├── ThreeBackground.tsx
│           ├── Nav.tsx
│           ├── Hero.tsx
│           ├── ExpandingFrame.tsx
│           ├── ExperienceSection.tsx
│           ├── WorkSection.tsx
│           ├── LogoSwipe.tsx
│           ├── EducationSection.tsx
│           ├── CircleReveal.tsx
│           └── ContactForm.tsx
└── client/                    # Express + TypeScript contact API (local dev)
    ├── server.ts
    ├── tsconfig.json
    ├── package.json
    ├── .env.example
    ├── routes/contact.ts
    └── controllers/contactController.ts
```

## Development

```bash
npm install            # root (nodemailer, for the API)
cd client && npm install && cp .env.example .env   # fill in SMTP credentials
npm --prefix client run dev   # API on http://localhost:5000
npm --prefix web install
npm --prefix web run dev      # http://localhost:5173 (proxies /api to :5000)
```

## Production build

```bash
npm ci
npm --prefix web ci
npm run typecheck             # checks api/contact.ts
npm --prefix web run build    # type-check + minified production bundle in web/dist/
npm --prefix web run preview  # locally preview the production build
```

Useful checks: `npm --prefix web run typecheck` and `npm --prefix web run lint`.

## Deploying to Vercel (fast path)

1. Push to GitHub, then **Add New → Project** in Vercel and import this repo with **Root Directory left at the repository root**.
2. In **Project Settings → Environment Variables**, add these (Production + Preview) — see `.env.example`:

   | Variable | Value |
   |---|---|
   | `SMTP_HOST` | `smtp.gmail.com` |
   | `SMTP_PORT` | `465` |
   | `SMTP_SECURE` | `true` |
   | `SMTP_USER` | `akashmansingh2006@gmail.com` |
   | `SMTP_PASS` | **Gmail App Password** (16 chars, not your normal password) |
   | `CONTACT_TO_EMAIL` | `akashmansingh2006@gmail.com` |

   For Gmail: enable 2FA → [App Passwords](https://myaccount.google.com/apppasswords) → create an app password for "Mail". Any SMTP provider (Resend, SMTP2GO, Mailgun, Outlook) works with the same variables.
3. **Deploy.** `vercel.json` configures everything:
   - Install: `npm ci && npm --prefix web ci`
   - Build: `npm --prefix web run build` (production React build)
   - Output: `web/dist`
   - Function: `api/contact.ts` → `POST /api/contact`
   - Immutable caching for hashed assets and security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`)

After deployment, clicking **Send Email** on the site opens the contact form; submitting sends the message to `CONTACT_TO_EMAIL` with the visitor's address set as `Reply-To`.

## Updating content

- **Contact / email** — `web/src/components/Hero.tsx`, `web/src/components/CircleReveal.tsx`, `web/src/components/ContactForm.tsx`
- **Skills** — `SKILL_ROWS` and `MARQUEE_ITEMS` in `web/src/components/LogoSwipe.tsx`
- **Projects** — `PROJECTS` in `web/src/components/WorkSection.tsx`
- **Experience / involvement** — `INVOLVEMENTS` in `web/src/components/ExperienceSection.tsx`

## Local Express API (`client/`)

Mirrors `api/contact.ts` and is used by the Vite dev proxy on `/api`. See `client/.env.example` for SMTP settings.

```bash
cd client
npm install
npm run dev        # tsx watch server.ts
npm run typecheck  # tsc --noEmit
npm run build      # compiles to client/dist/
npm start          # node dist/server.js
```
