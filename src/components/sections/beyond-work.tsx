import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { LightboxGroup, LightboxTrigger } from "@/components/ui/lightbox";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { community } from "@/lib/data/community";
import { eclipseFeature } from "@/lib/data/photography";
import { races, sportsProfile } from "@/lib/data/sports";

/** True for values still holding a `[[placeholder]]`. */
const isPlaceholder = (value: string) => value.includes("[[");

/**
 * Photography, running and volunteering in one compact section — the person
 * behind the work, without competing with it for attention.
 */
export function BeyondWork() {
  const finishedRaces = races.filter(
    (race) => !isPlaceholder(race.event) && !isPlaceholder(race.time),
  );

  return (
    <Section
      id="beyond"
      callsign="Off"
      title="Away from the keyboard"
      className="bg-panel/40"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel">
            <LightboxGroup images={[{ src: eclipseFeature.image, alt: eclipseFeature.alt }]}>
              <div className="relative aspect-[16/9] border-b border-line bg-ground">
                <LightboxTrigger
                  index={0}
                  label={eclipseFeature.alt}
                  className="absolute inset-0 block"
                >
                  <Image
                    src={eclipseFeature.image}
                    alt={eclipseFeature.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover"
                  />
                </LightboxTrigger>
                <div className="pointer-events-none absolute left-3 top-3">
                  <Badge tone="signal">Featured by {eclipseFeature.outlet}</Badge>
                </div>
              </div>
            </LightboxGroup>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold">Photography</h3>
              <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted">
                My partial-eclipse frame from 12 August 2026 became the lead image of
                SRF&rsquo;s nationwide eclipse feature.
              </p>
              <a
                href={eclipseFeature.articleUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 font-mono text-hud uppercase text-signal-ink transition-colors hover:text-signal"
              >
                See it on SRF <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <article className="flex h-full flex-col rounded-xl border border-line bg-panel p-5">
            <h3 className="font-display text-lg font-semibold">Running</h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
              {sportsProfile.summary}
            </p>
            {finishedRaces.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {finishedRaces.map((race) => (
                  <li key={race.id} className="flex justify-between gap-3 text-sm">
                    <span>
                      {race.event} · {race.distance}
                    </span>
                    <span className="font-mono text-signal-ink">{race.time}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {!isPlaceholder(sportsProfile.profileUrl) ? (
              <a
                href={sportsProfile.profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 font-mono text-hud uppercase text-signal-ink transition-colors hover:text-signal"
              >
                Strava <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </article>
        </Reveal>

        <Reveal delay={0.16} className="h-full">
          <article className="flex h-full flex-col rounded-xl border border-line bg-panel p-5">
            <h3 className="font-display text-lg font-semibold">Community</h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
              Unpaid IT work that keeps local clubs and projects running.
            </p>
            <ul className="mt-4 space-y-3">
              {community
                .filter((entry) => !isPlaceholder(entry.organisation))
                .map((entry) => (
                  <li key={entry.id} className="text-sm">
                    <span className="font-medium">
                      {entry.url ? (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="transition-colors hover:text-signal-ink"
                        >
                          {entry.organisation}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                      ) : (
                        entry.organisation
                      )}
                    </span>
                    <span className="block font-mono text-hud uppercase text-faint">
                      {entry.role}
                      {!isPlaceholder(entry.period) ? ` · ${entry.period}` : ""}
                    </span>
                  </li>
                ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
