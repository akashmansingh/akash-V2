# Portfolio Website — Akash Mansingh

A pitch-black editorial personal portfolio built with **React 19 + TypeScript + Vite 8 + Tailwind CSS v4**, with Lenis smooth scrolling, GSAP ScrollTrigger framing, and a Three.js background. An optional **Express + TypeScript + Nodemailer** contact API lives in `client/` (not wired to the frontend).

```
akash-V2/
├── vercel.json                # Vercel production build + cache/security headers
├── web/                       # Production frontend
│   ├── index.html
│   ├── vite.config.ts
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
│           └── CircleReveal.tsx
└── client/                    # Optional Express + TypeScript contact API
    ├── server.ts
    ├── tsconfig.json
    ├── package.json
    ├── .env.example
    ├── routes/contact.ts
    └── controllers/contactController.ts
```

## Development

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm --prefix web ci
npm --prefix web run build    # type-check + minified production bundle in web/dist/
npm --prefix web run preview  # locally preview the production build
```

Useful checks: `npm --prefix web run typecheck` and `npm --prefix web run lint`.

## Deploying to Vercel

Import the repository with the **Root Directory left at the repository root** — `vercel.json` configures everything:

- Install: `npm --prefix web ci`
- Build: `npm --prefix web run build` (production React build)
- Output: `web/dist`
- Immutable caching for hashed assets and basic security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`)

## Updating content

- **Contact / email** — `web/src/components/Hero.tsx` and `web/src/components/CircleReveal.tsx`
- **Skills** — `SKILL_ROWS` and `MARQUEE_ITEMS` in `web/src/components/LogoSwipe.tsx`
- **Projects** — `PROJECTS` in `web/src/components/WorkSection.tsx`
- **Experience / involvement** — `INVOLVEMENTS` in `web/src/components/ExperienceSection.tsx`

## Contact API (`client/`)

Unused while the site uses `mailto:` links. See `client/.env.example` for SMTP settings if you wire up a live form later.

```bash
cd client
npm install
npm run dev        # tsx watch server.ts
npm run typecheck  # tsc --noEmit
npm run build      # compiles to client/dist/
npm start          # node dist/server.js
```
