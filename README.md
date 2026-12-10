# ThronZ Digital website

One-page website for **ThronZ Digital**, an AI-first digital agency ("Your AI Growth Partner"), plus a working **ThronZ AI Audit** tool, a site-wide **ThronZ AI Assistant** chatbot and Privacy/Terms pages.

Signature feature: a 3D headquarters (Three.js / react-three-fiber, a single instanced mesh with a custom shader) that **assembles floor by floor as you scroll** and is completed, crown and spire included, when the footer arrives.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · react-three-fiber / Three.js · Lucide icons. No database is required to run it.

## Run locally
```bash
npm install
cp .env.example .env.local   # optional: fill in keys
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Deploy (Vercel)
1. Import this repo at vercel.com/new (framework is auto-detected).
2. Add environment variables from `.env.example` (at least one lead channel, see below).
3. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your real domain for canonical URLs and the sitemap.

## What works now, and what needs keys

| Feature | Status |
|---|---|
| One-page site: hero, tools marquee, problem, services bento, AI in action, commitments, audit teaser, Royal Receptionist, industries, work (concepts), process, Growth OS preview, pricing, 2027 roadmap, about/team, testimonials, FAQ, contact, final CTA | ✅ Live |
| Scroll-built 3D HQ, reduced-motion support, mobile-tuned DPR | ✅ Live |
| **AI Audit** (`/audit`, `POST /api/audit`): really fetches the page, robots.txt, sitemap.xml and llms.txt and scores 10 categories with measured checks; rule-based top 3 fixes; print/PDF export | ✅ Live (no key needed) |
| Audit: Google PageSpeed mobile lab score | 🔑 `PAGESPEED_API_KEY` |
| Audit: AI-written summary (clearly labelled) | 🔑 `ANTHROPIC_API_KEY` |
| **Chatbot** (`POST /api/chat`) | ✅ Knowledge-base mode (labelled) without a key · 🔑 LLM mode with `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` |
| Lead capture (contact form, chat hand-over, audit report request) → `POST /api/lead` | 🔑 Needs at least one of `LEAD_WEBHOOK_URL` (n8n/Make/Zapier/HubSpot), Supabase, or Resend. In production with none configured the form shows an honest error instead of a fake success. In dev, leads are written to `.data/leads.jsonl`. |
| Cal.com booking link after a lead | 🔑 `NEXT_PUBLIC_CAL_LINK` |
| Growth OS dashboard, Royal Receptionist integrations (Voiceflow, Botpress, Vapi, Retell, ManyChat, WhatsApp) | 🗓 Future phase. Preview uses clearly labelled sample data. |

## Content
All business facts (services, prices, tiers, FAQs, roadmap) live in `lib/content.ts`, taken from the 2027 Business Roadmap. The chatbot's system prompt (`lib/ai/systemPrompt.ts`) and offline answers (`lib/ai/knowledgeBase.ts`) read from the same file. Contact details and socials are placeholders in `brand` until real ones are supplied. Add real, approved testimonials to `testimonials` in `components/sections/Business.tsx`; the section shows an honest empty state until then.

## Security
- Audit SSRF protection (`lib/audit/safeFetch.ts`): http/https on ports 80/443 only, every DNS answer checked at connect time against private/reserved ranges (blocks localhost, cloud metadata and DNS rebinding), manual redirect re-validation, 2 MB / 10 s caps.
- Per-IP rate limits on chat, audit and lead routes (in-memory; swap for Upstash/Redis when running several instances).
- Input validation and length caps, honeypot spam field, no secrets in client code, security headers in `next.config.ts`.

## Database
`supabase/schema.sql` creates a `leads` table (RLS on, server-only access) and the starting tables for Growth OS client accounts with role-based access.

## API
- `POST /api/audit` `{ url }` → `{ report, aiSummary }` or `{ error }`
- `POST /api/chat` `{ messages: [{ role, content }] }` → `{ reply, mode: "ai" | "knowledge-base", suggestions?, action? }`
- `POST /api/lead` `{ source: "contact"|"chat"|"audit", email, name?, company?, website?, industry?, services?, budget?, goals?, meta? }` → `{ ok, calLink? }` or `{ ok: false, error }`

## Brand
Logo: `components/ui/Logo.tsx` (three architectural pillars rising into a crown with a circuit node; gold-on-dark, mono and 32 px favicon in `app/icon.svg`). Tokens: `app/globals.css` (`@theme`). Fonts: Clash Display + General Sans (Fontshare), Cinzel + Playfair Display Italic (Google Fonts).
