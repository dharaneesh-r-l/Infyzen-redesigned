# Infyzen Technologies — Redesigned Website

Modern web application for **Infyzen Technologies** (*"Think Digital, Grow Global"*), built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, and interactive 3D scenes powered by Three.js / React Three Fiber.

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router)
- **UI & Language:** React 19, TypeScript `5.7.3`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), `tw-animate-css`, `class-variance-authority`, `clsx`, `tailwind-merge`
- **3D & Motion:** Three.js, `@react-three/fiber`, Framer Motion, GSAP
- **Components & Icons:** `@base-ui/react`, `shadcn`, `lucide-react`
- **Analytics:** `@vercel/analytics` (enabled when `NODE_ENV === 'production'`)

## Available Routes

- `/` — Home page
- `/about` — About Infyzen Technologies
- `/services` — Services overview
- `/contact` — Contact page
- Solution pages:
  - `/networking-solutions`
  - `/cloud-solutions`
  - `/it-strategy-solutions`
  - `/biometric-solutions`
  - `/firewall-security`
  - `/surveillance-system`
  - `/video-conferencing`
  - `/security-management`
  - `/infrastructure-solutions`
  - `/industrial-iot`

## Project Structure

```text
.
├── app/
│   ├── [page]/page.tsx      # Static-generated service & info routes
│   ├── globals.css          # Global styles & Tailwind CSS v4 setup
│   ├── layout.tsx           # Root layout, metadata, fonts, Vercel Analytics
│   └── page.tsx             # Home route
├── components/
│   ├── infyzen-data.ts      # Site content & service data
│   ├── infyzen-site.tsx     # Main site layout and page renderer
│   ├── three/               # 3D scenes (HeroInfrastructureScene, NetworkTopology3D, ServiceDetail3D, useWebGLSupport)
│   └── ui/                  # UI primitives (button)
├── lib/
│   └── utils.ts             # Utility helpers
├── public/                  # Static assets and partner brand logos
├── next.config.mjs          # Next.js configuration and security headers
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── HOW_TO_RUN.md            # Step-by-step setup and run instructions
```

## Quick Start

See [HOW_TO_RUN.md](./HOW_TO_RUN.md) for full setup and run instructions.

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.
