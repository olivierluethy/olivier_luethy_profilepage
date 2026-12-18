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
