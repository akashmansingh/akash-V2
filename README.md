# Portfolio Website — Akash Mansingh

A dark blueprint-themed personal portfolio built with **React + TypeScript + Vite + Tailwind CSS v4**, with a standalone **Express + TypeScript + Nodemailer** contact API.

```
akash-V2/
├── web/                       # React + TypeScript frontend (Vite + Tailwind v4)
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── package.json
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── index.css
│       ├── hooks/
│       │   └── useReveal.ts
│       └── components/
│           ├── MeshBackground.tsx
│           ├── ProgressBar.tsx
│           ├── Nav.tsx
│           ├── Hero.tsx
│           ├── About.tsx
│           ├── Education.tsx
│           ├── Skills.tsx
│           ├── ExperienceWork.tsx
│           ├── Contact.tsx
│           ├── Footer.tsx
│           └── SectionHeader.tsx
└── client/                    # Express + TypeScript contact API
    ├── server.ts
    ├── tsconfig.json
    ├── package.json
    ├── .env.example
    ├── routes/
    │   └── contact.ts
    └── controllers/
        └── contactController.ts
```

## Quick start (frontend)

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

Type-check, lint, and build:

```bash
npm run typecheck
npm run lint
npm run build      # output goes to web/dist/
```

## Deploying the frontend

Deploy `web/dist/` to any static host:
- **Vercel** — import the repo, set root to `web/`, Vite is auto-detected
- **Netlify** — build command: `npm run build`, publish dir: `web/dist`
- **GitHub Pages** — push `dist/` contents or use `gh-pages`

## Contact API (`client/`)

Currently unused while `Contact.tsx` uses a `mailto:` link. See `client/.env.example` for SMTP settings if you wire up a live form.

```bash
cd client
npm install
npm run dev        # tsx watch server.ts
npm run typecheck  # tsc --noEmit
npm run build      # compiles to client/dist/
npm start          # runs node dist/server.js
```

## Updating content

- **Email** — search `[YOUR EMAIL]` in `web/src/components/Hero.tsx` and `web/src/components/Contact.tsx`
- **Projects / Experience** — edit `web/src/components/ExperienceWork.tsx`
- **Skills** — edit the `groups` array in `web/src/components/Skills.tsx`
