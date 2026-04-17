# Davis Kuriakose — Portfolio

Personal portfolio site built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**. Dark navy theme. Deployed on Vercel.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.4 (App Router) |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Deployment | Vercel |
| Forms | Formspree |
| Logos | Clearbit Logo API |

## Project Structure

```
portfolio-davis/
├── app/
│   ├── layout.tsx        # Root layout, metadata, fonts
│   ├── page.tsx          # Home page — assembles all sections
│   └── globals.css       # Global styles, Tailwind directives
├── components/
│   ├── Navbar.tsx        # Sticky nav with smooth scroll links
│   ├── Hero.tsx          # Landing section
│   ├── About.tsx         # Bio, info cards, university logo
│   ├── Skills.tsx        # Tech skill tags grouped by category
│   ├── Experience.tsx    # Work history timeline with company logos
│   ├── Certifications.tsx# AWS, HackerRank, Neotys credentials
│   ├── Recommendations.tsx# LinkedIn-style recommendation cards
│   ├── Contact.tsx       # Formspree-powered contact form
│   ├── Footer.tsx        # Links and copyright
│   └── LogoImage.tsx     # Client component — logo with text fallback
├── public/               # Static assets
├── next.config.ts        # Image remotePatterns (Clearbit)
└── tailwind.config.ts
```

## Prerequisites

- **Node.js** v17+ (project uses `node_modules/next` v16)
- **npm** v8+

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Start production server (after build) |
| `npm run lint` | Run ESLint |

## Personalisation Checklist

Before deploying, update these placeholders:

- [ ] **LinkedIn URL** — search for `linkedin.com/in/davis-kuriakose` in `components/` and replace with real URL
- [ ] **GitHub URL** — search for `github.com/davis-kuriakose` and replace with real URL
- [ ] **Formspree Form ID** — in `Contact.tsx`, replace `YOUR_FORM_ID` with your [Formspree](https://formspree.io) form ID
- [ ] **Certification verify links** — update `verifyUrl` fields in `Certifications.tsx` with real credential URLs

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import the GitHub repo
3. Vercel auto-detects Next.js — no extra config needed
4. Click **Deploy**

Every push to `main` triggers a redeploy automatically.

## Notes

- Company logos are fetched from [Clearbit Logo API](https://clearbit.com/logo) at runtime. If a logo fails to load, a coloured initials badge is shown as fallback.
- The `LogoImage` component (`components/LogoImage.tsx`) is a client component; all other components are server-rendered by default.
- The `.tmp` file in `components/` is a build artefact and can be deleted safely.
