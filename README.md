# Mohammad Faiz — Developer Portfolio

An Editorial Swiss minimalist developer portfolio showcasing full-stack web applications and AI engineering projects. Designed around a high-contrast **Signal Red (`#E10600`)**, **Warm Cream (`#F5F5F0`)**, and **Black (`#0A0A0A`)** palette with sumi-e ink artwork, bold display typography, and smooth Framer Motion transitions.

## Features

- **Editorial Hero Section** — Full-bleed widescreen artwork with oversized display typography, elevated legible CTAs, and resume download.
- **About Me & Journey Timeline** — Structured 12-column editorial layout featuring a connected progression timeline (`01`–`05`), quick stats, education details, and focus areas.
- **Projects Showcase** — Filterable and dedicated project views highlighting flagship work including **Agentra AI**, **Synapse AI**, and **ChatWave**.
- **Interactive Developer Terminal & Contact** — Built-in command-line interface (`help`, `about`, `projects`, `skills`, `contact`, `clear`), one-click email copy, and a contact form wired for inbox delivery.
- **Motion System** — Cohesive Framer Motion animations with a fixed top scroll progress bar, route transitions, and clip-path reveals.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Typography:** Anton (Display), Inter (Body), JetBrains Mono (Metadata & Terminal)
- **Deployment:** Vercel

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── hero-wide.png
│   └── Mohammad_Faiz_Resume.pdf
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts   # Optional: Resend API handler
│   │   ├── projects/              # Projects listing & detail pages
│   │   ├── layout.tsx             # Global layout & scroll progress bar
│   │   ├── template.tsx           # Route transition animations
│   │   └── page.tsx               # Landing page
│   └── components/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Terminal.tsx           # Interactive terminal + contact form
│       └── MotionPrimitives.tsx   # Reusable Framer Motion wrappers
└── package.json
