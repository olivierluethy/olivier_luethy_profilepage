# Recruiter-focused homepage — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-order and trim the homepage so employer work at Coop Rechtsschutz AG leads, add a photo lightbox, and move the full project archive to `/projects`.

**Architecture:** Data-driven sections (`src/lib/data/*.ts` → `src/components/sections/*.tsx`), composed in `src/app/page.tsx` in the order given by `src/lib/sections.ts` (which also drives the jump-nav). One new client component (lightbox) uses React context so server-rendered sections can place triggers.

**Tech Stack:** Next.js 16.3 (App Router, see `node_modules/next/dist/docs/` before using unfamiliar APIs), React 19, Tailwind 4, TypeScript, simple-icons.

**Spec:** `docs/superpowers/specs/2026-12-18-recruiter-focus-design.md`

## Global Constraints

- Site copy is English (existing convention); keep the existing tone (plain, evidence-first).
- CORA: no screenshots, no internal hostnames/IPs/project IDs, no customer data, no colleague names, no commit counts, no internal metrics. Link only to the public press release `https://www.cooprecht.ch/de/blog/coop-rechtsschutz-gewinnt-innovationspreis-mit-ki-assistentin-cora/`.
- Do not claim the user won the CORA innovation award (it was awarded 30.11.2025, before the user joined on 01.09.2026). Say "award-winning AI legal assistant".
- Coop Rechtsschutz period: "Sept. 2026 — Present". Delta Logic period: "Aug. 2024 — July 2026".
- No unit-test framework exists in this repo; verification per task is `npm run lint` + `npx tsc --noEmit`, and at the end `npm run build` plus a visual check in the running app. Do not add a test framework.
- Branch: `feat/recruiter-focus` (already created, based on `feat/hackathon-photos-and-carbs`).

---

### Task 0: Install dependencies and baseline

- [ ] **Step 1:** `npm ci`
- [ ] **Step 2:** `npx tsc --noEmit && npm run lint` — Expected: passes (record any pre-existing errors; don't fix unrelated ones).
- [ ] **Step 3:** Check icon keys exist: `node -e "const s=require('simple-icons');for(const k of ['siNuxt','siNuxtdotjs','siTerraform','siGooglecloud','siGooglegemini','siDocker','siPostgresql'])console.log(k,!!s[k])"` — note which Nuxt key exists for Task 5.

### Task 1: Lightbox component

**Files:**
- Create: `src/components/ui/lightbox.tsx`

**Interfaces:**
- Produces: `LightboxGroup({ images: LightboxImage[]; children: ReactNode })`, `LightboxTrigger({ index: number; label: string; className?: string; children: ReactNode })`, `type LightboxImage = { src: string; alt: string }`.

- [ ] **Step 1: Write the component**

```tsx
"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface LightboxImage {
  src: string;
  alt: string;
}

const LightboxContext = createContext<((index: number) => void) | null>(null);

/**
 * Wraps a set of thumbnails. Any `LightboxTrigger` inside opens the shared
 * dialog at its index. Server components can render triggers as children,
 * so sections stay server-rendered.
 */
export function LightboxGroup({
  images,
  children,
}: {
  images: LightboxImage[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);

  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : images[index];
  const many = images.length > 1;

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current === null) return;
          const dx = event.clientX - startX.current;
          startX.current = null;
          if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
        aria-label={current?.alt ?? "Image viewer"}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {current ? (
          <div className="relative flex size-full items-center justify-center p-4 sm:p-10">
            <div className="relative size-full">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/60 px-3 py-1.5 font-mono text-hud uppercase text-white hover:border-white"
            >
              Esc ✕
            </button>

            {many ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/60 px-3 py-2 text-white hover:border-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/60 px-3 py-2 text-white hover:border-white"
                >
                  →
                </button>
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-hud uppercase text-white/80">
                  {(index ?? 0) + 1} / {images.length}
                </p>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </LightboxContext.Provider>
  );
}

/** A button that opens the surrounding `LightboxGroup` at `index`. */
export function LightboxTrigger({
  index,
  label,
  className = "",
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(LightboxContext);
  return (
    <button
      type="button"
      onClick={() => open?.(index)}
      aria-label={`Enlarge: ${label}`}
      className={`cursor-zoom-in ${className}`}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 2:** `npx tsc --noEmit && npm run lint` — Expected: pass.
- [ ] **Step 3:** Commit `feat: add lightbox component`.

### Task 2: Hackathons — SwissHacks 2025 photo + lightbox

**Files:**
- Create: `public/images/swisshacks-2025/closing-ceremony.jpg` (copy from `/private/tmp/claude-501/s/188041735554/scratchpad/dl/sh25-weekend.jpeg`)
- Modify: `src/lib/data/hackathons.ts` (swisshacks-2025 entry), `src/components/sections/hackathons.tsx`

**Interfaces:** Consumes `LightboxGroup`, `LightboxTrigger` from Task 1.

- [ ] **Step 1:** Copy the image. In `hackathons.ts` set swisshacks-2025 `image: "/images/swisshacks-2025/closing-ceremony.jpg"` (no `photos`).
- [ ] **Step 2:** In `hackathons.tsx`, per event compute `const images = [...new Set([event.image, ...(event.photos ?? [])])].map((src) => ({ src, alt: \`${event.event} — event photo\` }));`. Wrap the image `<div>` and the photo strip in `<LightboxGroup images={images}>`. Wrap the main `<Image>` in `<LightboxTrigger index={0} label={images[0].alt} className="absolute inset-0 block">` (keep the winner badge outside the button). Each strip `<li>` contains `<LightboxTrigger index={images.findIndex((i) => i.src === photo)} label={...} className="absolute inset-0 block">` around its `<Image>`.
- [ ] **Step 3:** `npx tsc --noEmit && npm run lint`.
- [ ] **Step 4:** Commit `feat: hackathon photo lightbox and SwissHacks 2025 photo`.

### Task 3: Employment data + "Work at Coop Rechtsschutz" section

**Files:**
- Create: `src/lib/data/employment-work.ts`, `src/components/sections/employment-work.tsx`
- Create: `public/images/work/legaldoq.png` (screenshot of `https://crs.legaldoq.ch/` at 1400×900, taken with headless Chrome: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=1400,900 --screenshot=public/images/work/legaldoq.png https://crs.legaldoq.ch/`; inspect it — it must show only the public landing page, no personal data)

**Interfaces:**
- Produces: `interface EmploymentWork { id; product; role; summary; highlights: string[]; stack: string[]; link?: { label: string; href: string }; image?: string }`, `employmentWork: readonly EmploymentWork[]`, `employmentAlso: string`.

- [ ] **Step 1: Data file**

```ts
/**
 * Work shipped at Coop Rechtsschutz AG (Sept. 2026 — Present).
 *
 * Public-safe by design: CORA is an internal product, so its entries use
 * feature-level wording only and link to the public press release. No
 * screenshots, hostnames, customer data, colleague names or commit counts.
 */

export interface EmploymentWork {
  id: string;
  product: string;
  /** What I did, e.g. "Built from scratch". */
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Public URL only. */
  link?: { label: string; href: string };
  /** Only public-safe screenshots. */
  image?: string;
}

export const employmentWork: readonly EmploymentWork[] = [
  {
    id: "cora",
    product: "CORA — AI legal assistant",
    role: "Built the new web app from scratch · extended the backend",
    summary:
      "The new web front end of Coop Rechtsschutz's award-winning AI legal assistant.",
    highlights: [
      "Seven work areas — chat, research, customer service, company search, translation, text assistant and templates — all live in production.",
      "Live voice dialogue and dictation, and answers that cite their sources down to the sentence.",
      "Four languages and privacy-first retention: conversations are deleted automatically after seven days.",
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "Vertex AI", "Google Cloud", "Terraform"],
    link: {
      label: "Innovation award (press release)",
      href: "https://www.cooprecht.ch/de/blog/coop-rechtsschutz-gewinnt-innovationspreis-mit-ki-assistentin-cora/",
    },
  },
  {
    id: "cora-office",
    product: "CORA for Word & Outlook",
    role: "Built from scratch, solo",
    summary:
      "An Office add-in that brings the assistant into the documents and emails where legal work actually happens.",
    highlights: [
      "Shipped v1.0 within three days of starting.",
      "Multi-chat workspace, semantic search across past chats, and multi-document upload with PDF preview.",
      "Built-in template library for standard letters.",
    ],
    stack: ["TypeScript", "Office.js", "Playwright"],
  },
  {
    id: "legaldoq",
    product: "LegalDoq",
    role: "Maintain & extend",
    summary:
      "A multi-tenant platform where customers fill in legal templates and download the finished document — in German, French or Italian.",
    highlights: [
      "Live preview that highlights each answer in the document as you type.",
      "Signed customer links, multi-column forms and 31 newly enabled templates.",
      "Production deployments on Google Cloud Run via Terraform.",
    ],
    stack: ["Nuxt", "PostgreSQL", "Google Cloud", "Terraform"],
    link: { label: "crs.legaldoq.ch", href: "https://crs.legaldoq.ch/" },
    image: "/images/work/legaldoq.png",
  },
  {
    id: "textli",
    product: "Textli — plain-language simplifier",
    role: "Redesign & hardening",
    summary:
      "Turns dense legal text into easy-to-read or plain language with generative AI.",
    highlights: [
      "Split-view redesign on its own design system.",
      "Switched to a faster model to cut waiting time.",
      "Rate limiting and security fixes.",
    ],
    stack: ["Nuxt", "Vertex AI", "Docker"],
    link: { label: "textli.ch", href: "https://textli.ch/" },
  },
] as const;

/** One line under the cards for smaller or internal work. */
export const employmentAlso =
  "Also: maintenance of vertragshilfe.ch (WordPress), and an internal agentic issue tracker that analyses each ticket and drafts the pull request.";
```

- [ ] **Step 2: Section component** (`id="work"`, callsign `"Job"`)

```tsx
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { CoverArt } from "@/components/ui/cover-art";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { employmentAlso, employmentWork } from "@/lib/data/employment-work";

/** What I build in my day job — first thing after the hero. */
export function EmploymentWork() {
  return (
    <Section
      id="work"
      callsign="Job"
      title="What I build at Coop Rechtsschutz"
      lede="Full Stack Engineer since September 2026 — legal-tech and AI products used by a Swiss legal-insurance company and its customers."
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {employmentWork.map((item, index) => (
          <li key={item.id}>
            <Reveal delay={index * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors hover:border-signal/50">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={`${item.product} — public landing page`}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <CoverArt coverImage="" favicon="" title={item.product} sizes="" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-mono text-hud uppercase text-signal-ink">{item.role}</p>
                  <h3 className="mt-2 text-balance font-display text-xl font-semibold">
                    {item.product}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="relative pl-5 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.55em] before:size-1.5 before:bg-signal"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  {item.link ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-5 inline-flex items-center gap-2 font-mono text-hud uppercase text-signal-ink transition-colors hover:text-signal"
                    >
                      {item.link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal delay={0.2}>
        <p className="mt-6 text-pretty text-sm leading-relaxed text-muted">{employmentAlso}</p>
      </Reveal>
    </Section>
  );
}
```

- [ ] **Step 3:** Take + inspect the LegalDoq screenshot (see Files).
- [ ] **Step 4:** `npx tsc --noEmit && npm run lint`.
- [ ] **Step 5:** Commit `feat: add work at Coop Rechtsschutz section`.

### Task 4: Experience, hero, site metadata

**Files:** Modify `src/lib/data/timeline.ts`, `src/lib/site.ts`, `src/components/sections/experience.tsx`

- [ ] **Step 1:** Prepend to `timeline`:

```ts
  {
    id: "coop-rechtsschutz",
    period: "Sept. 2026 — Present",
    role: "Full Stack Engineer",
    organisation: "Coop Rechtsschutz AG",
    kind: "work",
    description:
      "Building legal-tech and AI products end to end — front end, back end and cloud deployment — for a Swiss legal-insurance company.",
    highlights: [
      "Built the new web app of CORA, the company's award-winning AI legal assistant, from scratch — live in production within five weeks.",
      "Built the CORA add-in for Word and Outlook solo; v1.0 shipped within three days.",
      "Maintain and extend LegalDoq and Textli on Google Cloud Run with Terraform.",
    ],
  },
```

Change Delta Logic `period` to `"Aug. 2024 — July 2026"`; its `id` stays.
- [ ] **Step 2:** Experience lede → `"No computer science degree. A Swiss apprenticeship, then shipping software in real teams — now full stack with AI at Coop Rechtsschutz."`
- [ ] **Step 3:** `site.ts`:
  - `jobTitle: "Full Stack Engineer · Coop Rechtsschutz AG"`
  - `tagline: "Full Stack Engineer at Coop Rechtsschutz AG — I build the web and Office apps of CORA, an award-winning AI legal assistant, and ship legal-tech products on Google Cloud."`
  - `description: "Full Stack Engineer at Coop Rechtsschutz AG, building AI and legal-tech products end to end: the web app and Word/Outlook add-in of the award-winning AI legal assistant CORA, plus LegalDoq and Textli on Google Cloud. Overall winner of SwissHacks 2024 and developer of Chrome extensions used by thousands. Based in Lucerne, Switzerland."`
  - `heroStats`: `[{ value: "4", label: "Products at Coop Rechtsschutz" }, { value: "1st", label: "SwissHacks 2024" }, { value: "7k+", label: "Peak extension users" }]`
  - `navLinks`: insert `{ label: "Projects", href: "/projects" }` after Work.
- [ ] **Step 4:** `npx tsc --noEmit && npm run lint`; commit `feat: add Coop Rechtsschutz to experience and hero`.

### Task 5: Core stack + /projects archive page

**Files:**
- Create: `src/lib/data/core-stack.ts`, `src/components/sections/core-stack.tsx`, `src/app/projects/page.tsx`
- Modify: `src/lib/tech-icons.ts` (add `Nuxt`, `Terraform`, `"Google Cloud"`, `"Vertex AI"`), `src/components/sections/tech-stack.tsx` and `all-projects.tsx` (titles for archive page), `src/app/projects/[slug]/page.tsx:67` (`/#projects` → `/projects`), `src/app/sitemap.ts` (add `/projects`)

- [ ] **Step 1:** `tech-icons.ts` add `Nuxt: "<key from Task 0>"`, `Terraform: "siTerraform"`, `"Google Cloud": "siGooglecloud"`, `"Vertex AI": "siGooglegemini"`. `tech-categories.ts` add `Nuxt: "Frameworks & Libraries"`, `Terraform: "Tools & Platforms"`, `"Google Cloud": "Tools & Platforms"`.
- [ ] **Step 2:** `core-stack.ts`:

```ts
/** The stack I use day to day, grouped — the short version for the homepage. */
export const coreStack: readonly { group: string; tech: string[] }[] = [
  { group: "Frontend", tech: ["React", "TypeScript", "Next.js", "Nuxt", "Tailwind CSS"] },
  { group: "Backend", tech: ["Python", "FastAPI", "Node.js", "PostgreSQL"] },
  { group: "AI", tech: ["Vertex AI", "OpenAI API", "RAG / vector search"] },
  { group: "Cloud & DevOps", tech: ["Google Cloud", "Terraform", "Docker", "Vercel"] },
] as const;
```

- [ ] **Step 3:** `core-stack.tsx` (server component, `id="stack"`, callsign `"Stack"`, title `"The stack I work in every day"`, no lede): a `grid gap-4 sm:grid-cols-2 lg:grid-cols-4` of cards; each card `<h3>` group name in `font-mono text-hud uppercase text-faint`, then `<ul>` of rows with the icon from `techIcon(name)` (`<svg viewBox="0 0 24 24" className="size-5"><path d={icon.path} fill="currentColor"/></svg>`, `opacity-50` when not branded) and the name. Below the grid an `ActionLink href="/projects"` "All projects & full tech map".
- [ ] **Step 4:** `src/app/projects/page.tsx`:

```tsx
import type { Metadata } from "next";

import { AllProjects } from "@/components/sections/all-projects";
import { TechStack } from "@/components/sections/tech-stack";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "All projects",
  description: "Every side project — shipped, archived or abandoned — filterable by tech and tag.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <TechStack />
      <AllProjects />
    </>
  );
}
```

(Check `buildMetadata`'s signature in `src/lib/metadata.ts` and match it.) Change `AllProjects` title to `"Every project"` (keep lede).
- [ ] **Step 5:** Fix `/#projects` link in `[slug]/page.tsx`; add `{ url: absoluteUrl("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.8 }` to sitemap.
- [ ] **Step 6:** `npx tsc --noEmit && npm run lint`; commit `feat: core stack section and /projects archive page`.

### Task 6: Selected side projects (from the GitHub audit, 2026-12-18)

User decision: featured = **lucerne3d, TuneVote, DecisionGuru, crosswin**. Remove DeepL Ultimate from the site.

**Files:**
- Create: `content/projects/lucerne3d.mdx`, `content/projects/crosswin.mdx`, `public/images/projects/lucerne3d-cover.png` (headless-Chrome screenshot of https://lucerne3d.ch at 1600×900, inspect before use)
- Modify: `featured: true` in `tunevote.mdx`, `decisionguru.mdx`; `featured: false` in `blackbox-lab.mdx`, `flickclean.mdx`, `document-intelligence.mdx`, `sentinel.mdx`
- Delete: `content/projects/deepl-ultimate.mdx` (+ its cover image if unused elsewhere)
- Modify: `src/components/sections/featured-projects.tsx`

- [ ] **Step 1:** Write `lucerne3d.mdx` (status active, startDate 2026-10, liveUrl https://lucerne3d.ch, githubUrl "" (private repo), tags Web/3D/Open data/Real-time; stack TypeScript, Three.js, Node.js, Vite, Playwright, nginx). Body: open-data pipeline (swissALTI3D, swissBUILDINGS3D LOD2, SWISSIMAGE, OSM, GWR, Swiss GTFS), pre-processed static data + live worker (GTFS-RT, weather, air quality), strict CSP / no client API keys, A* routing of transit legs over OSM because GTFS lacks shapes, LOD2 buildings streamed by proximity and decoded in a worker, unit + Playwright E2E tests, self-hosted (nginx + systemd timer for daily timetable rebuild).
- [ ] **Step 2:** Write `crosswin.mdx` (status active, startDate 2026-11, githubUrl https://github.com/olivierluethy/crosswin, tags Developer tools/AI/Desktop; stack C#, .NET, Wine, Docker, MCP). Body: run existing WPF/WinForms apps on macOS/Linux under Wine without migration; `inspect` verdict; UI tree via accessibility; real input; MCP server so AI agents can drive and verify apps; Flutter/Android mobile preview. Be honest: early-stage, verified with small sample apps.
- [ ] **Step 3:** Set featured flags; delete DeepL Ultimate.
- [ ] **Step 4:** `FeaturedProjects`: `id="projects"`, callsign `"Side"`, title `"Side projects I ship on my own time"`; ActionLink `href="/projects"` `"See every project"`.
- [ ] **Step 5:** lint/tsc; commit `feat: feature lucerne3d, TuneVote, DecisionGuru, crosswin`.

### Task 7: Beyond work section + Maker lightbox

**Files:**
- Create: `src/components/sections/beyond-work.tsx`
- Modify: `src/components/sections/maker.tsx` (drone photos → lightbox)
- Delete: `src/components/sections/photography.tsx`, `sports.tsx`, `community.tsx` (only if no other importers: `grep -rn "sections/photography\|sections/sports\|sections/community" src`)

- [ ] **Step 1:** `beyond-work.tsx` (`id="beyond"`, callsign `"Off"`, title `"Away from the keyboard"`): three columns (`grid gap-6 lg:grid-cols-3`):
  - **Photography:** eclipse image (aspect 16/9) inside `LightboxGroup`/`LightboxTrigger` (alt `eclipseFeature.alt`), badge `Featured by SRF`, one sentence "Lead image of SRF's nationwide eclipse feature, 12 August 2026.", external link "See it on SRF" → `eclipseFeature.articleUrl`.
  - **Running:** `sportsProfile.summary`; list `races` filtered to entries whose `event` and `time` don't contain `"[["`, else show nothing extra; Strava link only if `!sportsProfile.profileUrl.startsWith("[[")`.
  - **Community:** for each `community` entry: organisation (linked if `url`), role, period — skip `period` text when it contains `"[["`.
- [ ] **Step 2:** `maker.tsx`: per drone build, `images = [build.image, ...build.gallery].map((src) => ({ src, alt: build.title }))`; wrap image + strip in `LightboxGroup`, main image trigger index 0, gallery thumb index `i + 1`.
- [ ] **Step 3:** Delete the three old section files if unused.
- [ ] **Step 4:** lint/tsc; commit `feat: merge photography, sports, community into beyond-work`.

### Task 8: Wire homepage order + nav

**Files:** Modify `src/app/page.tsx`, `src/lib/sections.ts`, `src/components/section-icons.tsx`

- [ ] **Step 1:** `homeSections`:

```ts
  { id: "top", short: "Home", label: "Home" },
  { id: "work", short: "Work", label: "Work at Coop Rechtsschutz" },
  { id: "path", short: "Experience", label: "Experience" },
  { id: "hackathons", short: "Hackathons", label: "Hackathons" },
  { id: "projects", short: "Projects", label: "Side projects" },
  { id: "maker", short: "Maker", label: "Maker & FPV drones" },
  { id: "stack", short: "Stack", label: "Tech stack" },
  { id: "beyond", short: "Beyond", label: "Beyond work" },
  { id: "writing", short: "Writing", label: "Writing" },
  { id: "contact", short: "Contact", label: "Contact" },
```

- [ ] **Step 2:** `section-icons.tsx`: `work` → briefcase (move current `path` icon drawing), `path` → a timeline/clock icon (`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`), `projects` keeps grid, add `beyond` → reuse the camera drawing; remove `photography`, `sports`, `community` keys.
- [ ] **Step 3:** `page.tsx` render order: `Hero, EmploymentWork, Experience, Hackathons, FeaturedProjects, Maker, CoreStack, BeyondWork, LatestPosts, ContactCta`; update the doc comment ("employer work sits directly under the hero").
- [ ] **Step 4:** Check `LatestPosts` and `ContactCta` use ids `writing` / `contact` (unchanged).
- [ ] **Step 5:** lint/tsc; commit `feat: recruiter-first homepage order`.

### Task 9: Verify

- [ ] **Step 1:** `npm run build` — Expected: success, `/projects` listed as a static route.
- [ ] **Step 2:** `npm run dev`, open `http://localhost:3000` and check: section order and jump-nav highlight; employer cards; lightbox on hackathon, maker and eclipse photos (click, ←/→, Esc, backdrop click); `/projects` shows all projects and tech-logo filtering still works; a project page's back link goes to `/projects`. Take screenshots (desktop 1440 wide, mobile 390 wide) with headless Chrome.
- [ ] **Step 3:** Confidentiality grep on the diff: `git diff master -- src content | grep -niE "crsai|tailscale|10\.|172\.|192\.168|project-id|@cooprecht" ` — Expected: no hits.
- [ ] **Step 4:** Fix anything found, commit, report to the user.
