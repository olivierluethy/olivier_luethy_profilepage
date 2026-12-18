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
