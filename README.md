# Portfolio Website — Akash Mansingh

A dark blueprint-themed personal portfolio built with **React + Vite + Tailwind CSS v4**.

```
portfolio-website/
├── frontend/                  # React app (Vite + Tailwind v4)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx           # entry point
│       ├── App.jsx            # root component
│       ├── index.css          # Tailwind import + design tokens
│       ├── hooks/
│       │   └── useReveal.js   # IntersectionObserver scroll reveal hook
│       └── components/
│           ├── MeshBackground.jsx
│           ├── ProgressBar.jsx
│           ├── Nav.jsx
│           ├── Hero.jsx
│           ├── About.jsx
│           ├── Education.jsx
│           ├── Skills.jsx
│           ├── ExperienceWork.jsx
│           ├── Contact.jsx
│           ├── Footer.jsx
│           └── SectionHeader.jsx
└── backend/                   # Express API (contact form → email)
    ├── server.js
    ├── package.json
    ├── .env.example
    ├── routes/contact.js
    └── controllers/contactController.js
```

## Quick start

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

To build for production:
```bash
npm run build      # output goes to frontend/dist/
```

## Deploying the frontend

After `npm run build`, deploy the `frontend/dist/` folder to any static host:
- **Vercel** — import the repo, set root to `frontend/`, Vite is auto-detected
- **Netlify** — build command: `npm run build`, publish dir: `frontend/dist`
- **GitHub Pages** — push `dist/` contents or use the `gh-pages` package

## Updating content

All content lives in the component files under `src/components/`. Key spots:
- **Email** — search `[YOUR EMAIL]` in `Hero.jsx` and `Contact.jsx`, replace with your real address
- **Projects** — add `<article>` cards in `ExperienceWork.jsx` when you have them
- **Experience** — same file, replace the `SectionNote` with real entries
- **Skills** — edit the `groups` array in `Skills.jsx`

## Backend

The `backend/` folder is a small Express server for a future contact form.
Currently unused since Contact uses a mailto link.
See `backend/.env.example` for setup if you want to re-add a form later.
