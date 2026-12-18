/**
 * The stack I use day to day, grouped — the short version for the homepage.
 * Names must match keys in `tech-icons.ts` to get a brand mark.
 */
export const coreStack: readonly { group: string; tech: string[] }[] = [
  { group: "Frontend", tech: ["React", "TypeScript", "Next.js", "Nuxt", "Tailwind CSS"] },
  { group: "Backend", tech: ["Python", "FastAPI", "Node.js", "PostgreSQL"] },
  { group: "AI", tech: ["Vertex AI", "OpenAI API", "RAG / vector search"] },
  { group: "Cloud & DevOps", tech: ["Google Cloud", "Terraform", "Docker", "Vercel"] },
] as const;
