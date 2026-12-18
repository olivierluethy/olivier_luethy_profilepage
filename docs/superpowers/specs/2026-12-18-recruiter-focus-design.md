# Recruiter-focused homepage — design

**Date:** 2026-12-18 · **Status:** approved in chat, pending spec review

## Problem

The homepage reads as a hobby showcase: a tech-logo wall and 42 side projects
sit above the experience section, and the current employer (Coop Rechtsschutz
AG, since Sept. 2026) is missing entirely — the timeline still lists Delta
Logic AG as "Present". A recruiter skimming for ~30 seconds should instead see
the professional work first: what was built, in which role, with what result.

Reference: a colleague's portfolio (karmenmand.com) leads with employer work
and has no tech-stack section.

## Goals

1. Employment work at Coop Rechtsschutz is the first thing after the hero.
2. Experience timeline is correct.
3. Side projects and stack are trimmed to the strongest evidence; nothing is
   deleted — the full archive stays at `/projects`.
4. Photos can be viewed enlarged (lightbox).
5. SwissHacks 2025 gets a real event photo.

## Non-goals

- No per-product detail pages for employer work (keeps confidentiality risk low).
- No changes to `/projects/[slug]`, blog, maker sub-pages, contact form.
- No new screenshots of CORA or Textli (internal / login-only products).

## Confidentiality rules (CORA)

CORA is an internal AI product. Only publish what is already public:
feature-level wording ("voice dialogue", "answers with cited sources",
"Word & Outlook add-in"), plus a link to the public press release
(cooprecht.ch, 30.11.2025, innovation award). Never: internal hostnames, IPs,
project IDs, customer/case data, colleague names, architecture internals,
internal metrics. No CORA screenshots; use a neutral generated cover.

## Homepage order (new)

| # | id | Section | Change |
|---|---|---|---|
| 1 | `top` | Hero | jobTitle → "Full Stack Engineer · Coop Rechtsschutz AG"; tagline and hero stats re-based on employer work (e.g. "4" products worked on at Coop Rechtsschutz, "1st" SwissHacks 2024, "3,000+" weekly extension users) |
| 2 | `work` | **Work at Coop Rechtsschutz** (new, replaces "Featured work" as the `work` anchor) | 4 cards + 1 compact line, see below |
| 3 | `path` | Experience | add Coop Rechtsschutz entry; Delta Logic → "Aug. 2024 — July 2026" |
| 4 | `hackathons` | Hackathons | unchanged layout; SwissHacks 2025 photo; lightbox |
| 5 | `projects` | Selected side projects | featured list cut to 3 (DecisionGuru, FlickClean, Blackbox Lab — the two hackathon projects already appear under Hackathons); link "All projects →" to `/projects` |
| 6 | `maker` | Maker & FPV drones | stays its own section (differentiator: hardware, CAD, FPV); unchanged content, lightbox on photos |
| 7 | `stack` | Stack | replace logo wall with 4 grouped lists, ~12–15 items |
| 8 | `beyond` | **Beyond work** (new) | merges Photography, Sports, Community into one compact section |
| 9 | `writing` | Writing | unchanged |
| 10 | `contact` | Contact | unchanged |

Removed from the homepage: "Everything else" (`AllProjects`) list. The old
`photography`, `sports`, `community` anchors are replaced by `beyond`
(`homeSections` and nav icons updated accordingly); `maker` keeps its anchor.

## Employer-work cards

Data in new file `src/lib/data/employment-work.ts`:

```ts
interface EmploymentWork {
  id: string;
  product: string;
  role: string;          // e.g. "Built from scratch"
  summary: string;       // one sentence, public-safe
  highlights: string[];  // 2–3 outcome bullets
  stack: string[];
  link?: { label: string; href: string };  // public URL only
  image?: string;        // only public-safe screenshots
}
```

Content (public-safe wording):

1. **CORA — AI legal assistant (web app redesign & backend)** — *Built the new
   frontend from scratch; extended the backend.* Seven work areas (chat,
   research, customer service, company search, translation, text assistant,
   templates), live voice dialogue and dictation, answers with cited sources,
   four languages, privacy-first 7-day deletion. Stack: React, TypeScript,
   Python, FastAPI, Vertex AI / Gemini, GCP Cloud Run, Terraform. Link: press
   release (innovation award).
2. **CORA Office add-in (Word & Outlook)** — *Built from scratch, solo.*
   Multi-chat workspace, semantic chat search, multi-document upload with PDF
   preview, template library. v1.0 shipped within three days. Stack:
   TypeScript, Office.js.
3. **LegalDoq / DoqHub** — *Maintain & extend a multi-tenant document
   platform.* Live preview, signed customer links, 31 templates enabled,
   production deployments. Stack: Nuxt, Postgres, Cloud Run, Terraform. Link:
   crs.legaldoq.ch. Image: screenshot of the public page (user supplies or we
   capture from the public site).
4. **Textli — plain-language simplifier** — *Redesign & hardening.* Split-view
   redesign with own design system, faster model, rate limiting and security
   fixes. Stack: Nuxt, Vertex AI. Link: textli.ch.

Compact line under the cards: "Also: maintenance of vertragshilfe.ch
(WordPress) and an internal agentic issue tracker that drafts pull requests."

Commit counts are not shown (they invite comparison with colleagues and are
internal); outcomes are.

## Experience timeline

New first entry:
- period "Sept. 2026 — Present", role "Full Stack Engineer", organisation
  "Coop Rechtsschutz AG", kind `work`, highlights = 3 one-liners condensing
  the cards (CORA redesign, Office add-in, LegalDoq/Textli).
Delta Logic entry: period "Aug. 2024 — July 2026".

The résumé page (`/resume`) reads the same data if it uses `timeline`;
verify and keep consistent.

## Stack section

Replace `TechGrid` usage on the homepage with grouped lists derived from
real job usage:
- Frontend: React, TypeScript, Next.js, Nuxt, Tailwind CSS
- Backend: Python, FastAPI, Node.js, PostgreSQL
- AI: Vertex AI / Gemini, OpenAI API, RAG / vector search
- Cloud & DevOps: Google Cloud Run, Terraform, Docker, Vercel

Brand icons reused from `tech-icons.ts`. The full tech grid moves to
`/projects` (it is project-derived, so it belongs with the archive).

## Beyond work

One section with three compact tiles (Photography, Sports, Community), each:
title, one line, 1–3 thumbnails (lightbox-enabled). Reuses existing data
files; the old Photography/Sports/Community section components are removed
if no longer used elsewhere. Maker/FPV is NOT part of this — it keeps its own
section (user decision, 2026-12-18).

## Lightbox

New client component `src/components/ui/lightbox.tsx`:
- Props: `images: { src: string; alt: string }[]`, controlled `index | null`,
  `onClose`, `onIndexChange`.
- Native `<dialog>` (focus trap, Esc, backdrop for free), `next/image` with
  `sizes="100vw"` and `object-contain`.
- ←/→ keys, swipe (pointer events), prev/next buttons, counter "2 / 3".
- Respects `prefers-reduced-motion`.
- Thumbnails become `<button>`s with accessible names.
Used by Hackathons (main image + photo strip), Maker photos and Beyond work
thumbnails.

## Assets

- SwissHacks 2025: `public/images/swisshacks-2025/closing-ceremony.jpg`
  (Tenity, group photo of all participants at the award ceremony).
- CORA / add-in covers: generated via existing `cover-art` component, no
  screenshots.

## Testing

- `npm run build` and `npm run lint` pass.
- Run the app and check: section order + jump-nav, cards render, lightbox
  (mouse, keyboard, mobile swipe), `/projects` still lists all 42.
- Grep the diff for internal hostnames/IPs/IDs before committing.
