# Rithwik Racharla — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4** and **TypeScript**, organised as a small Turborepo monorepo.

Live: https://portfolio-xi-gules-pzsso0bbxv.vercel.app

## Features

- Minimal dark design: zinc neutrals with a single mint accent; colours checked for WCAG AA contrast.
- Pointer effects: custom cursor (dot + trailing ring, hover/label states, click ripple), card spotlights, magnetic buttons and a page glow. These only run on mouse/trackpad, and touch and `prefers-reduced-motion` users get the native experience.
- Scroll progress bar and scroll reveals use CSS scroll-driven animations (no JavaScript).
- AI assistant backed by **Groq** (`openai/gpt-oss-20b` by default). The panel's code loads only when opened. The API route has rate limits, input caps, a same-origin check and token limits, and visitors can't send `system` prompts.
- Contact form delivered by email through **Resend**, with server-side validation, a honeypot and rate limiting.
- SEO: metadata, Open Graph image, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, web manifest and icon.
- Security headers, no open image proxy, no secrets in the repo.

## Structure

```
apps/web/                  Next.js app
  src/app/                 layout, page, API routes (chat, contact), SEO files
  src/components/          layout (nav, footer, effects), sections, chat
  src/content/             site.ts (personal details) and projects.ts
  src/lib/                 rate limiter, HTTP helpers, assistant prompt
packages/content/          zod schemas and shared limits
packages/ui/               Dialog primitive + cn() helper
packages/design-tokens/    Tailwind v4 theme (theme.css)
```

Edit your details in `apps/web/src/content/site.ts` and projects in `apps/web/src/content/projects.ts`. The UI, SEO metadata and the AI assistant all read from these two files.

## Setup

Requires Node.js 20.9+.

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # then fill in the keys
npm run dev                                     # http://localhost:3000
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `GROQ_API_KEY` | for the assistant | https://console.groq.com/keys |
| `GROQ_MODEL` | no | defaults to `openai/gpt-oss-20b` |
| `RESEND_API_KEY` | for the contact form | https://resend.com/api-keys |
| `CONTACT_TO_EMAIL` | no | inbox that receives messages |
| `CONTACT_FROM_EMAIL` | no | sender; keep `onboarding@resend.dev` until you verify a domain |
| `NEXT_PUBLIC_SITE_URL` | recommended | canonical URL for SEO |

If a key is missing, the related feature shows a friendly "email me instead" message rather than breaking.

## Scripts

```bash
npm run build      # production build
npm run lint       # ESLint (flat config)
npm run typecheck  # TypeScript in every package
npm run format     # Prettier
```

## Deployment (Vercel)

1. Root Directory: `apps/web` (framework preset: Next.js).
2. Add the environment variables above under Project → Settings → Environment Variables.
3. Push to `main` to deploy.
